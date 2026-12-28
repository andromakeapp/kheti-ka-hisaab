# खेती का हिसाब (Kheti ka Hisaab)

छोटे किसानों के लिए हिंदी में खेती के पैसे के कैलकुलेटर — फसल की लागत और मुनाफ़ा, KCC ब्याज, फसल बीमा प्रीमियम, सोलर पंप सब्सिडी और ज़मीन नाप। सादा HTML, CSS और JavaScript; कोई build step नहीं, कोई dependency नहीं, कोई tracking नहीं।

**Live:** https://khetihisaab.surge.sh

## क्या है इसमें

5 कैलकुलेटर (`tools/`):

| पेज | क्या निकलता है |
|---|---|
| `fasal-lagat-munafa.html` | प्रति बीघा/एकड़ फसल की लागत, मुनाफ़ा (गेहूँ, धान, सरसों, चना, आलू) |
| `kcc-byaj.html` | KCC पर 4% और 7% ब्याज, समय पर भुगतान पर सब्सिडी |
| `fasal-bima-premium.html` | PMFBY फसल बीमा प्रीमियम (खरीफ/रबी, सिंचित/असिंचित) |
| `solar-pump.html` | सोलर पंप की लागत और सब्सिडी के बाद किसान का हिस्सा |
| `zameen-naap.html` | बीघा, एकड़, हेक्टेयर, गज, वर्ग मीटर में ज़मीन नाप |

4 लेख (`blog/`): गेहूँ की प्रति बीघा लागत, KCC का 4% ब्याज कैसे मिलता है, PMFBY क्लेम के 72 घंटे, सोलर पंप सब्सिडी की प्रक्रिया।

बाकी पेज: `about.html`, `contact.html`, `privacy.html`, `disclaimer.html`, `sitemap.xml`, `favicon.svg`।

## चलाना

कोई install नहीं चाहिए। `index.html` ब्राउज़र में खोल लें, या लोकल सर्वर से देखें:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## दाम और दरें

कैलकुलेटर में डिफ़ॉल्ट लागत और सरकारी दरें (MSP, KCC ब्याज, PMFBY प्रीमियम दर, सोलर पंप सब्सिडी स्लैब) भरी हुई हैं, पर हर आंकड़ा बदला जा सकता है। साइट पर साफ़ लिखा है कि आंकड़े अनुमानित हैं — पैसा देने या काग़ज़ भरने से पहले सरकारी पोर्टल पर दर जाँच लें। यह टूल सलाह नहीं देता, सिर्फ़ हिसाब लगाता है।

## प्रोजेक्ट की स्थिति

यह प्रोजेक्ट दिसंबर 2026 में शुरू हुआ है और अभी शुरुआती दौर में है — कुछ ही कैलकुलेटर और लेख हैं, और यूज़र छोटा है। आगे और फसलें, और ब्लॉक/तहसील के हिसाब से लागत जोड़ी जाएगी।

## योगदान

गलत दर, गलत हिसाब, या किसी फसल का अनुपस्थित होना — issue खोल दें। हिंदी या अंग्रेज़ी, दोनों ठीक हैं।

## लाइसेंस

MIT — `LICENSE` देखें।

---

# Kheti ka Hisaab (English)

Hindi farm-money calculators for small farmers in Uttar Pradesh: crop cost and profit per bigha/acre, KCC (Kisan Credit Card) interest, PMFBY crop-insurance premium, solar pump subsidy, and land-unit conversion. Plain HTML, CSS and JavaScript. No build step, no dependencies, no tracking, no cookies.

**Live:** https://khetihisaab.surge.sh

## Contents

Five calculators under `tools/`: crop cost and profit (wheat, paddy, mustard, gram, potato), KCC interest at 4% and 7% with the repayment subsidy, PMFBY premium by season and irrigation, solar pump cost after subsidy, and a land-unit converter (bigha, acre, hectare, gaj, square metre). Four explainer articles under `blog/`, plus about, contact, privacy and disclaimer pages.

## Running it

No install needed. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

## Rates and figures

Default costs and government rates (MSP, KCC interest, PMFBY premium rates, solar pump subsidy slabs) are pre-filled and every field is editable. The site states that figures are estimates and asks users to check the official portal before paying money or filing anything. The tool does arithmetic; it does not give advice.

## Status

Started December 2026 and still early: a handful of calculators and articles, and a small user base. More crops and block-level cost figures are next.

## Contributing

Open an issue for a wrong rate, a wrong calculation, or a missing crop. Hindi or English, both fine.

## License

MIT, see `LICENSE`.
