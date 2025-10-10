using Microsoft.AspNetCore.Mvc;
using System.Net.Http;
using System.Threading.Tasks;

namespace Fall2025_Project2_dchanthirath.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SearchController : ControllerBase
    {
        private readonly IConfiguration _configuration;
        private readonly IHttpClientFactory _httpClientFactory;

        // The constructor gets the secrets (IConfiguration) and a tool for making web requests (IHttpClientFactory)
        public SearchController(IConfiguration configuration, IHttpClientFactory httpClientFactory)
        {
            _configuration = configuration;
            _httpClientFactory = httpClientFactory;
        }

        [HttpGet]
        public async Task<IActionResult> Query([FromQuery] string q)
        {
            if (string.IsNullOrEmpty(q))
            {
                return BadRequest("Search query cannot be empty.");
            }

            // Securely read your keys from secrets.json
            var apiKey = _configuration["KEY:API_KEY"];
            var searchEngineId = _configuration["ENGINE_ID:SEARCH_ENGINE_ID"];

            var apiUrl = $"https://www.googleapis.com/customsearch/v1?q={Uri.EscapeDataString(q)}&cx={searchEngineId}&key={apiKey}";

            var client = _httpClientFactory.CreateClient();
            var response = await client.GetAsync(apiUrl);

            if (response.IsSuccessStatusCode)
            {
                var content = await response.Content.ReadAsStringAsync();
                return Content(content, "application/json");
            }

            // If the call to Google fails, return an error
            return StatusCode((int)response.StatusCode, "Failed to retrieve search results from Google.");
        }
    }
}
