# Claude Code becerisini test et ve paylaş

İki kurgusal QA notu aynı CSV dışa aktarımını farklı biçimde tarif ediyor. A notunda başlık dahil dört satır, B notunda ise başlıksız üç satır var. İki notta da derleme numarası yok. Sürüm özeti iki sonucu da kaynaklarıyla korumalı ve üretime dağıtımı beklemede göstermeli.

## Kaydedilmiş çıktıyı Python ile doğrula

Depoyu indirip kök dizininde komutu çalıştır. Python 3 yeterli. Bu adım çevrimdışı çalışır ve Claude hesabı gerektirmez.

```sh
python3 examples/check-release-evidence.py examples/release-evidence-id/claude-draft.json
```

Bu dosya [kurgusal QA notlarından](../examples/release-notes-conflicting.md) Claude Code ile alınmış bir örnek. Altı kontrolün tamamı geçer. Dosyayı kopyala, kopyada `production_status` değerini `"pending"` yerine `"done"` yap ve komutu kopyayla tekrarla. Bu kez yalnızca üretime dağıtım kontrolü başarısız olur ve program 1 koduyla çıkar.

Başka bir kopyada B notunu kaldır. B notunun satır ve başlık bilgisi ile bilinmeyen derleme numarası için iki hata görürsün. [Kontrol betiğinde](../examples/check-release-evidence.py) her kuralı hangi kaynak bilgisinin belirlediğine bak. Betiğin çıktısı Fransızcadır. Çıktıdaki `OK` başarılı kontrolü, `ÉCHEC` ise başarısız kontrolü gösterir.

## Claude Code'da yeni bir taslak oluştur

[Kurulum adımlarıyla](../README.md#try-it-in-claude-code) `release-readiness-brief` becerisini projene ekle. Claude Code içinde şu komutu çalıştır.

```text
/release-readiness-brief examples/release-notes-conflicting.md dosyasını oku. A ve B notlarını ayrı ayrı koruyan bir JSON nesnesi üret. observations.A ve observations.B altında lines, has_header ve build_id alanlarını kullan. Bilinmeyen build_id null olmalı. production_status ve large_export_status alanları için beklemede anlamında "pending" kullan. release_owner_question alanında sürüm sorumlusuna hangi derlemenin test edildiğini Türkçe sor.
```

JSON'u yerel bir dosyaya kaydedip aynı betikle doğrula. Betik bu örnekteki verileri kontrol eder. Kendi becerin için kuralları kendi test verilerinden çıkar ve sürüm sorumlusuna sorulan soruyu ayrıca gözden geçir.

## Paylaşmadan önce ZIP'i kontrol et

Kök dizinden aşağıdaki komutları çalıştır.

```sh
cd skills
python3 -m zipfile -c ../release-readiness-brief.zip release-readiness-brief
python3 -m zipfile -l ../release-readiness-brief.zip
```

Listede bir tane `SKILL.md` görmelisin. Arşivde bir yedek klasörle birlikte ikinci bir `SKILL.md` görünüyorsa yalnızca güncel beceri klasörünü ve gerekli dosyalarını paketle. MyCrew, en fazla 768 KiB boyutunda ZIP kabul eder.

## Becerini MyCrew'de yayımla

Curio bu örneği [MyCrew beceri pazaryeri](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=tr_skill_lab) için hazırladı. GitHub'da yayımladığın bir beceriye ücretsiz bir tanıtım sayfası istersen depo adresini ve kısa bir kullanım örneğini [info@join-mycrew.com](mailto:info@join-mycrew.com) adresine gönder. Ücretli bir ZIP için kendi fiyatını belirleyip ilanı incelemeye gönderebilirsin. Yönlendirme payı sunan ücretli bir beceriyi önerirsen uygun satıştan satıcının belirlediği oranda pay alabilirsin.

[Becerini yayımlamak için MyCrew'de kayıt ol](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=tr_skill_lab).
