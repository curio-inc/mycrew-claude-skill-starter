"""Check the layout and text files of a MyCrew skill ZIP locally."""

import argparse
import re
import stat
import sys
import unicodedata
from pathlib import Path, PurePosixPath
from zipfile import ZIP_DEFLATED, ZIP_STORED, BadZipFile, ZipFile
from zlib import error as CompressionError


MAX_ARCHIVE_SIZE = 768 * 1024
MAX_EXPANDED_SIZE = 2 * 1024 * 1024
MAX_FILE_SIZE = 512 * 1024
MAX_ENTRIES = 100
TEXT_EXTENSIONS = {".md", ".txt", ".csv", ".json", ".yaml", ".yml", ".py", ".js", ".mjs"}
UNSUPPORTED_PART = re.compile(r'^[.]|[. ]$|[\\\\:<>|"*?\x00-\x1f]|^(con|prn|nul|aux|com\d|lpt\d)(\.|$)', re.I)


def check_archive(path):
    if path.stat().st_size > MAX_ARCHIVE_SIZE:
        raise ValueError("The ZIP exceeds 768 KiB. Remove files the skill does not need.")

    kinds = {}
    skill_files = []
    with ZipFile(path) as archive:
        entries = archive.infolist()
        if len(entries) > MAX_ENTRIES or sum(entry.file_size for entry in entries) > MAX_EXPANDED_SIZE:
            raise ValueError("Keep at most 100 entries and 2 MiB of uncompressed files.")

        for entry in entries:
            name = entry.orig_filename
            directory = entry.is_dir()
            parts = (name[:-1] if directory else name).split("/")
            mode = stat.S_IFMT(entry.external_attr >> 16)
            expected_mode = stat.S_IFDIR if directory else stat.S_IFREG
            if mode not in (0, expected_mode) or entry.flag_bits & 1:
                raise ValueError(f"Use ordinary, unencrypted files and directories. Check {name!r}.")
            if len(name.encode("utf-16-le")) // 2 > 240 or any(
                not part or UNSUPPORTED_PART.search(part) for part in parts
            ):
                raise ValueError(f"Use a relative ZIP path without hidden or reserved names. Check {name!r}.")

            key = ()
            for index, part in enumerate(parts):
                key += (unicodedata.normalize("NFC", part).lower(),)
                is_file = index == len(parts) - 1 and not directory
                if kinds.get(key) == "file" or (is_file and key in kinds):
                    raise ValueError(f"Two entries use the same path. Check {name!r}.")
                kinds[key] = "file" if is_file else "directory"

            if directory:
                continue
            if PurePosixPath(name).suffix.lower() not in TEXT_EXTENSIONS:
                raise ValueError(f"Remove or replace the unsupported file {name!r}.")
            if entry.file_size > MAX_FILE_SIZE:
                raise ValueError(f"Each file must fit within 512 KiB. Check {name!r}.")
            if entry.compress_type not in (ZIP_STORED, ZIP_DEFLATED):
                raise ValueError(f"Repack with standard ZIP compression. Check {name!r}.")

            try:
                source = archive.read(entry).decode("utf-8-sig")
            except UnicodeDecodeError:
                raise ValueError(f"Save {name!r} as UTF-8 text.") from None
            if "\0" in source:
                raise ValueError(f"Remove binary content from {name!r}.")
            if parts[-1] == "SKILL.md" and source.strip():
                skill_files.append(name)

    if len(skill_files) > 1:
        names = ", ".join(repr(name) for name in skill_files)
        raise ValueError(f"More than one nonempty SKILL.md: {names}. ZIP only the current skill folder.")
    if not skill_files:
        raise ValueError("Include one nonempty UTF-8 file named SKILL.md.")
    return skill_files[0]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("zip_path", type=Path)
    args = parser.parse_args()
    try:
        skill = check_archive(args.zip_path)
    except (BadZipFile, CompressionError, OSError, ValueError) as error:
        print(f"ZIP check failed. {error}", file=sys.stderr)
        return 1

    print(f"ZIP structure check passed for {skill!r}.")
    print("Submit the ZIP in MyCrew for review.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
