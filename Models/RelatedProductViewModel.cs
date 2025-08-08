using System;
namespace product_app.Models
{
	public class RelatedProductViewModel
	{
        public string Title { get; set; }
        public string ImageUrl { get; set; }
        public decimal Price { get; set; }
        public decimal? DiscountedPrice { get; set; }
    }
}

