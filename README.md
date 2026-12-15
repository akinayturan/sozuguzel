# Sözügüzel Aile Arşivi

Sözügüzel ailesinin soy araştırmasını, Sarıca Paşa ve Oğlu Umur Bey Vakfı’nı, mimari eserleri ve Fatih devrinin mülknamelerini bir araya getiren Türkçe site.

## Yerel önizleme

```sh
npm run build
python3 -m http.server 8787 --directory dist
```

<http://localhost:8787> adresini açın. Derleme Node.js 20 ve üzeriyle, harici paket kurulumu olmadan çalışır.

## Yayın

[Sözügüzel Aile Arşivi](https://sozuguzel.vercel.app/) Vercel’de yayımlanır. Vercel projesi GitHub’daki `akinayturan/sozuguzel` deposuna bağlıdır.

| Ayar | Değer |
| --- | --- |
| Proje adı | `sozuguzel` |
| Production branch | `main` |
| Framework preset | Other |
| Build command | `npm run build` |
| Build output directory | `dist` |

Berna hesabındaki eski Cloudflare Pages adresi, aynı sayfa yolunu koruyarak Vercel adresine yönlendirir. Yönlendirme dosyası yalnızca Cloudflare Pages derlemesinde üretilir.

## Arşive kayıt ekleme

Ana sayfa ve bölümler `content` altında yer alır. Eser, vakıf veya kaynak eklemek için `content/eserler`, `content/vakiflar` ya da `content/kaynaklar` içinde, örneğin `gelibolu-belgesi.html` adlı dosya açın. İlk satırda başlık ve kısa açıklama bulunur. Devamına kayıt metnini, belge künyesini ve bağlantılarını HTML olarak yazın.

```html
{"title":"Belgenin başlığı","description":"Belgenin kısa açıklaması","label":"Belge türü · Tarih"}
<p>Arşiv, tasnif, dosya ve belge numarasını buraya yazın.</p>
```

Derleme her kayda ayrı bir adres verir ve ilgili bölümde otomatik olarak listeler. Örneğin kaynaklar klasöründeki bu dosyanın adresi `/kaynaklar/gelibolu-belgesi/` olur. Eserlerde `city` alanına şehir adı yazılınca şehir süzgecine eklenir. İsteğe bağlı sayısal `order` alanı kayıtların sırasını belirler.

Aile ağacı `content/soy-agaci/index.html` dosyasındadır. Her yeni ebeveyn ve çocuk bağlantısını destekleyen belgenin künyesini veya yayımlanabilir özetini ekleyin. Ailenin özel nüfus kayıtlarını ve belge asıllarını dağıtım klasörü dışında saklayın. Vakfın güncel sicili ve tarihî haklar için belgeye dayanan açıklamayı ilgili kayıtta güncelleyin.

Rumelihisarı fotoğrafı Mustafa-trit20 tarafından Wikimedia Commons’ta CC BY-SA 4.0 lisansıyla yayımlandı. Fotoğraf künyesi sitede, yazı tipi lisansları `public/assets/fonts` dizininde yer alır.
