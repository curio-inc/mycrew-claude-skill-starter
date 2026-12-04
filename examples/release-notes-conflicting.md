# Fictional QA notes that disagree

- Before the change, the inventory export repeated its CSV header.
- The proposed change writes the header once.
- Local QA note A describes a three-item fixture that produced four lines, including one header.
- Local QA note B describes the same three-item fixture and reports three lines with no header.
- Neither note identifies the build tested.
- The large-export test and production deployment are pending.
