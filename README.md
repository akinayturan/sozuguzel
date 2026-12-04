# Sözügüzel Aile Arşivi

Sözügüzel ailesinin soy araştırmasını, Fatih devrinin veziri Saruca Paşa’nın tarihini, mimari eserleri ve vakıf kayıtlarını bir araya getiren Türkçe statik site.

## Yerel önizleme

```sh
python3 -m http.server 8080 --directory public
```

<http://localhost:8080> adresini açın. Site derleme veya paket kurulumu gerektirmez.

## Cloudflare Pages

Berna hesabındaki Cloudflare Pages projesini `akinayturan/sozuguzel` GitHub deposuna bağlayın.

| Ayar | Değer |
| --- | --- |
| Proje adı | `sozuguzel` |
| Production branch | `main` |
| Framework preset | None |
| Build command | Boş |
| Build output directory | `public` |

## Arşivi güncelleme

İçerik `public/index.html` dosyasındadır. Aile ağacına bir kuşak eklenirken ebeveyn ve çocuk bağlantısını destekleyen belgeyi, arşiv numarasını veya yayımlanabilir bir özeti ekleyin. Ailenin özel nüfus kayıtlarını ve belge asıllarını dağıtım klasörü dışında saklayın. Kültür varlığının fiziksel durumu, vakfın güncel sicili ve tarihî haklar için ilgili kaynak kaydını güncelleyin.

Rumelihisarı fotoğrafı Mustafa-trit20 tarafından Wikimedia Commons’ta CC BY-SA 4.0 lisansıyla yayımlandı. Fotoğraf ve yazı tiplerinin kaynak ve lisans bilgileri sitede ve `public/assets/fonts` dizininde yer alır.
