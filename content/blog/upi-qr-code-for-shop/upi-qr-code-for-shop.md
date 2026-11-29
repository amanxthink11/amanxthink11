---
title: "How to Make a UPI QR Code for Your Shop (Free)"
description: "Make a free UPI QR code for your shop from your bank, a UPI app or your own UPI ID, then print it, keep it safe from fraud and know what UPI payments cost."
date: "2026-11-29"
author: "Aman Singh"
canonical: "https://www.amanxthink11.com/blog/upi-qr-code-for-shop"
slug: "upi-qr-code-for-shop"
site_name: "Aman Singh"
lang: "en-IN"
kicker: "UPI payments"
og_image_alt: "Title card reading How to Make a UPI QR Code for Your Shop"
tags:
  - upi
  - qr code
  - small business
  - payments
---

A UPI QR code costs nothing to make. You can use the one your bank or UPI business app issues, or turn your own UPI ID into a QR code with any generator in a few minutes. Either way, test it with a ₹1 payment from another phone before you print copies for the counter.

This guide explains what the code contains, both ways to get one, how to print it so phones read it on the first try, the checks that keep it safe, and what UPI payments cost a shop under the rules notified in September 2026.

> **Key Takeaways**
>
> - A UPI QR code is a payment link that starts with `upi://pay?`. A counter code needs only your UPI ID (`pa`) and a payee name (`pn`).
> - Take a merchant QR from your bank or a UPI business app if you want payment alerts and settlement reports. Make your own from your UPI ID if a simple counter code is enough.
> - Keep a blank border four modules wide around the code, and test it with two different UPI apps before printing.
> - Receiving money never requires you to scan a QR code or enter your UPI PIN. Treat any request to do either as fraud.
> - Under a Finance Ministry notification dated 14 September 2026, banks and payment providers may not charge for RuPay debit card payments, or for UPI payments of up to ₹2,000.

## What is inside a UPI QR code?

A UPI QR code is a printed payment link. When a customer scans it, their UPI app reads the link and opens a payment screen with your details filled in. NPCI's UPI linking specification defines the format: the link starts with `upi://pay?` and carries named parameters ([NPCI UPI Linking Specifications 1.6](https://www.labnol.org/files/linking.pdf), a copy hosted by labnol.org). Google Pay's developer documentation lists the same parameters for apps that start UPI payments ([Google Pay for India](https://developers.google.com/pay/india/api/android/in-app-payments)).

A shop's counter code is the simplest kind: a static code with no amount in it. For a shop called Sharma Stores, the whole code can be this one line, where `@bank` stands in for your bank's UPI handle:

`upi://pay?pa=sharmastores@bank&pn=Sharma%20Stores&cu=INR`

<figure>
<svg viewBox="0 0 720 176" width="100%" role="img" aria-label="Diagram of a UPI payment link: upi://pay? followed by pa equals your UPI ID, pn equals the payee name, and cu equals INR">
<rect x="20" y="30" width="130" height="46" rx="8" fill="none" stroke="#6b7280"></rect>
<text x="85" y="60" font-size="18" text-anchor="middle" fill="currentColor">upi://pay?</text>
<rect x="165" y="30" width="215" height="46" rx="8" fill="none" stroke="#0d9488"></rect>
<text x="272" y="60" font-size="18" text-anchor="middle" fill="currentColor">pa=yourshop@bank</text>
<rect x="395" y="30" width="200" height="46" rx="8" fill="none" stroke="#ea580c"></rect>
<text x="495" y="60" font-size="18" text-anchor="middle" fill="currentColor">&amp;pn=Your%20Shop</text>
<rect x="610" y="30" width="95" height="46" rx="8" fill="none" stroke="#7c3aed"></rect>
<text x="657" y="60" font-size="18" text-anchor="middle" fill="currentColor">&amp;cu=INR</text>
<line x1="85" y1="76" x2="85" y2="100" stroke="#6b7280" stroke-width="2"></line>
<line x1="272" y1="76" x2="272" y2="100" stroke="#0d9488" stroke-width="2"></line>
<line x1="495" y1="76" x2="495" y2="100" stroke="#ea580c" stroke-width="2"></line>
<line x1="657" y1="76" x2="657" y2="100" stroke="#7c3aed" stroke-width="2"></line>
<text x="85" y="122" font-size="15" text-anchor="middle" fill="currentColor">payment link</text>
<text x="272" y="122" font-size="15" text-anchor="middle" fill="currentColor">your UPI ID</text>
<text x="495" y="122" font-size="15" text-anchor="middle" fill="currentColor">payee name</text>
<text x="657" y="122" font-size="15" text-anchor="middle" fill="currentColor">currency</text>
<text x="85" y="146" font-size="13" text-anchor="middle" fill="currentColor">scheme</text>
<text x="272" y="146" font-size="13" text-anchor="middle" fill="currentColor">required</text>
<text x="495" y="146" font-size="13" text-anchor="middle" fill="currentColor">required</text>
<text x="657" y="146" font-size="13" text-anchor="middle" fill="currentColor">optional</text>
</svg>
<figcaption>What a counter UPI QR code encodes. There is no amount, so each customer types it in their own app.</figcaption>
</figure>

| Parameter | What it holds | Needed on a counter code? |
|---|---|---|
| `pa` | Your UPI ID (the payee's virtual payment address) | Yes |
| `pn` | The payee name | Yes |
| `am` | A fixed amount, such as `250.00` | No. Leave it out so customers type the amount |
| `cu` | Currency. NPCI lists `INR` as the only supported value | Optional |
| `tn` | A short note about the payment | Optional |
| `tr` | Your own reference, such as a bill number | Optional on a static code |

NPCI's specification describes the small-shop case directly: a one-person shop can print a static code with just its UPI ID and name, and the customer enters the amount after scanning. When the link has no `am` value, the amount stays editable in the customer's app.

## Option 1: Get a merchant QR from your bank or UPI app

Banks and UPI apps offer business accounts that come with a QR code tied to your bank account. Choose this route if you want more than the code itself: payment alerts at the counter, settlement reports, or a sound box that announces each payment.

PhonePe's guide for merchants describes the usual setup, which the first four steps below follow ([PhonePe Business](https://business.phonepe.com/articles/what-is-upi-qr-code-payment-how-merchants-can-generate-and-accept-qr-payments)). The fifth is a check worth adding.

1. **Register** with a bank or UPI payment provider that offers merchant accounts, and complete the KYC process for your business.
2. **Link your business bank account**, so payments are credited straight to it.
3. **Generate the merchant QR code** in the provider's app or dashboard, usually in a section for merchant QR codes.
4. **Download or print the code** and display it clearly at your checkout counter.
5. **Test it with ₹1** from another phone before customers use it.

Before you pick a provider, compare what you actually get:

| What to check | Why it matters at the counter |
|---|---|
| Settlement time | When the money reaches your bank account |
| Payment alerts | An SMS, app notification or sound box means staff don't rely on the customer's screen |
| Sound box terms | Whether the speaker is free, rented or needs a deposit |
| Charges above ₹2,000 | The September 2026 notification protects UPI payments only up to ₹2,000, as the section on charges below explains |
| Reports | Daily statements make it easier to reconcile sales |

## Option 2: Make your own UPI QR code from your UPI ID

You need only a UPI ID and a QR code generator that supports UPI codes.

1. **Find your UPI ID.** Open your UPI app and look at your profile. The ID looks like `name@bankhandle`. Use the one linked to the account where shop payments should land.
2. **Enter the payee name.** Use your shop's name. A generator encodes the spaces for you, so `Sharma Stores` becomes `Sharma%20Stores` in the link.
3. **Leave the amount blank** for a counter code, so each customer types what they owe. Add an amount only for a single bill or a fixed-price item.
4. **Download the code** as a PNG or SVG file. An SVG stays sharp at any print size.
5. **Test with ₹1** using two different UPI apps on another phone, such as a family member's, because paying yourself from the same account may not work. Check that each payment appears in your own bank or UPI app, not just on their screen.
6. **Print it and put it up**, following the next section.

A static code has no expiry date. It keeps working until the UPI ID behind it stops working, so if you move your shop payments to a different bank account, make and print a new code.

## How to print a UPI QR code that scans on the first try

How you print and place the code matters as much as the code itself.

- **Keep the quiet zone.** Denso Wave, the company that invented the QR code, specifies a blank margin four modules wide on every side of the code ([Denso Wave](https://www.qrcode.com/en/howto/code.html)). A module is one of the small squares that make up the code. Don't trim the white border, and don't let a frame, sticker or logo cover it.
- **Use dark on light.** A black or dark code on a white card gives phone cameras the strongest contrast.
- **Check it from where customers stand.** Scan the printed code from that distance with an older phone before you laminate copies.
- **Avoid glare.** A matte finish, or a stand angled away from the light, keeps reflections off the code.
- **Label it.** Print your shop name and "Scan to pay with any UPI app" beside it, so customers know the code is yours. If you also display a review code, keep the two apart and label each one; the [guide to Google review QR codes](https://www.amanxthink11.com/blog/google-review-qr-code) covers that second code.

## Stay safe: three checks that stop UPI QR fraud

1. **Check your code every morning.** A printed code is only an image, and someone can paste a different one over it. Make sure the code on your counter is the one you printed.
2. **Confirm every payment yourself.** Trust the alert from your own bank, UPI app or sound box, not a screen that a customer shows you.
3. **Never scan a code or enter your PIN to receive money.** The Reserve Bank of India's fraud-awareness booklet tells people to "never scan any QR code to receive money" and says receiving money never requires a PIN ([RBI BE(A)WARE booklet](https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf)). The same booklet explains the logic: if an app asks for your PIN to complete a transaction, you are sending money, not receiving it.

## Does accepting UPI payments cost your shop anything?

For UPI payments of up to ₹2,000, and for RuPay debit card payments, no. A Finance Ministry notification dated 14 September 2026 (S.O. 5067(E), issued under section 10A of the Payment and Settlement Systems Act, 2007) names two payment modes: RuPay debit cards, and UPI transactions of up to ₹2,000. It bars every bank and system provider from charging a person who makes or receives a payment through either of them ([Gazette of India notification](https://www.livelawbiz.com/pdf_upload/2026/09/15/276170-700115.pdf), a copy hosted by LiveLaw). All India Radio's report on the notification gives the same summary ([News On AIR, 15 September 2026](https://newsonair.gov.in/upi-payments-of-up-to-2000-rupees-to-remain-free-of-bank-charges/)).

The notification sets no fee for larger UPI payments either. Business Today's report on it notes that the UPI and Services Steering Committee, headed by NPCI, had yet to decide on a charge framework for those payments ([Business Today](https://www.businesstoday.in/latest/economy/story/upi-stays-free-finance-ministry-bars-charges-on-transactions-up-to-rs-2000-555475-2026-09-14)). If many of your sales are above ₹2,000, check your bank's or app's current merchant terms.

## Frequently asked questions

### Can I use my personal UPI ID for the shop?

For a simple counter code, yes: a static code needs only a UPI ID and a name. Check your bank's terms for receiving business payments into a personal savings account, and keep shop payments separate so your sales are easier to reconcile. A merchant QR from your bank or a UPI business app adds payment alerts and reports.

### Should I put a fixed amount in the QR code?

Only for a single bill or a fixed-price item. NPCI's specification keeps the amount editable when `am` is missing, which is exactly what a counter code needs.

### Does a UPI QR code expire?

A static code doesn't. It stops working only if the UPI ID it points to stops working.

### What is the difference between a static and a dynamic UPI QR code?

A static code carries only your payee details and works for every customer. A dynamic code is made for one bill: NPCI's specification makes the amount mandatory in dynamic mode, and billing software can print one on each invoice with the bill number as its reference. The invoice itself still needs [the fields a GST tax invoice must show](https://www.amanxthink11.com/blog/gst-invoice-format).

## How this guide was checked

This guide was researched and drafted with AI assistance, and checked on 29 November 2026 against every source linked above: NPCI's UPI linking specification, Google Pay's developer documentation, PhonePe's merchant guide, Denso Wave's QR code guidance, the Reserve Bank of India's fraud-awareness booklet and the Gazette notification on UPI charges. Payment charges change by government notification, so check the date at the top of this page. If a rule changes or you spot a mistake, [email Aman](mailto:contact@amanxthink11.com) and the page will be corrected with a new update date.

Disclosure: the author builds a free QR code generator, named in the bio below. Any generator that supports UPI codes works for the steps in this guide.

## About the author

Aman Singh is a software engineer and founder based in Patna, Bihar. He builds [QuickQR](https://www.amanxthink11.com/work/quickqr), a free, open-source QR code platform for Indian businesses. Its [UPI QR code generator](https://quickqr.amanxthink11.com/upi-qr-code-generator) turns your UPI ID into a printable counter code and runs a readability check before you download it. Read more [about Aman](https://www.amanxthink11.com/#about) or [get in touch](https://www.amanxthink11.com/#contact).
