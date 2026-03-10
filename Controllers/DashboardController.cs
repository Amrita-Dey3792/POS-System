using Microsoft.AspNetCore.Mvc;

namespace POS_System.Controllers
{
    public class DashboardController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
