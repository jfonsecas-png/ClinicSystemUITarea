using Microsoft.AspNetCore.Mvc;

namespace MedicalSolutionUI.Controllers
{
    public class EmployeesController : Controller
    {
        public IActionResult EmployeeList()
        {
            return View();
        }

        public IActionResult ManagersList()
        {
            return View();
        }
    }
}