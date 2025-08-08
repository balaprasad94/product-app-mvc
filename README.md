#  BECOSOFT - Front-End Developer Test Assignment

##  Overview

This ASP.NET MVC project implements a modern, responsive **Product Detail Page** and a reusable **jQuery Toast Notification Plugin**. The solution demonstrates modular front-end development using Razor views, SCSS, Bootstrap v5.1.0, and jQuery.

---
## ASP .NET MVC CORE - Mac OS

## Product Detail Page

###  Features

- **Image Gallery**: Main image with clickable thumbnails
- **Product Info**: Title, SKU, brand, price (with discount), stock status
- **Actions**: Add to Cart and Add to Wishlist buttons
- **Tabs Section**: Description, Reviews, Specifications (toggleable)
- **Related Products**: Displayed using reusable product cards
- **Responsive Design**: Optimized for desktop, tablet, and mobile

###  Technologies Used

- ASP.NET MVC (Razor, C#)
- Bootstrap v5.1.0
- CSS 
- jQuery
- Font Awesome (icons)

###  Structure

- `_Layout.cshtml`: Shared layout with header/footer
- `Detail.cshtml`: Main product detail view
- Partial Views:
  - `_Tabs.cshtml`: Description/Reviews/Specs
  - `_RelatedProducts.cshtml`: Related items section
  - `_ProductCard.cshtml`: Reusable product card

---

##  ToastMessage Plugin

###  Plugin Name

`$.toastMessage`

###  Usage

```js
$.toastMessage('success', 'Item added to cart!');
$.toastMessage('error', 'Something went wrong.');
$.toastMessage('success', 'Item added to cart!', { sticky: true }); ``require manual close
$.toastMessage('error', 'Something went wrong!', { duration: 6000 });  ``set custom duration

```Toast Options
 sticky   boolean
 duration number 



##  Time Spent

This section outlines the approximate time invested in each part of the assignment:

| Task                          | Duration  |
|-------------------------------|-----------|
| Project setup                 | 30 mins   |
| Product detail layout         | 2 hr      |
| SCSS structure & styling      | 45 mins   |
| Toast plugin development      | 45 mins   |
| Partial views & integration   | 30 mins   |
| README documentation & polish | 15 mins   |
| **Total**                     | 4 hrs 45 mins |

> Note: Time estimates reflect focused development and testing on macOS.


##  SCSS Note

Due to working on **macOS**, I was unable to use the Windows-only **Web Compiler** extension to compile SCSS directly inside Visual Studio. However:

-  I created and structured SCSS files (`site.scss`,)
-  SCSS is organized for modularity and maintainability
-  SCSS was not compiled into CSS within the solution (can be compiled externally)