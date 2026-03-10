using Microsoft.AspNetCore.Mvc;
using POS_System.Models.ViewModels;

namespace POS_System.Controllers
{
    public class AuthController : Controller
    {
        public IActionResult Login()
        {
            return View();



        }

        public IActionResult Register()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Register(RegisterViewModel model)
        {

            if (!ModelState.IsValid)
                return View(model);


            return View();
        }

        public ContentResult Logout()
        {
            return Content("Logout Sucessfull");
        }
    }
}
