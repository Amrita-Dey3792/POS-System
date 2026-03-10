using Microsoft.AspNetCore.Mvc;

namespace POS_System.Controllers
{
    [Route("Dashboard/Products/")]
    public class ProductsController : Controller
    {
        [Route("")]
        public IActionResult Products()
        {
            return View();
        }

        [HttpGet("Add")]
        public IActionResult AddProduct()
        {
            return View("ProductForm");
        }
    }
}
