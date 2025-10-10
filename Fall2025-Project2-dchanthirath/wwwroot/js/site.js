// site.js

$(document).ready(function () {

    const backgroundImages = [
        'url("https://images.unsplash.com/photo-1568657704598-602700bd9694?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
        'url("https://images.unsplash.com/photo-1607688719755-7a7d78d26ca9?q=80&w=948&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
        'url("https://images.unsplash.com/photo-1519666213631-be6e024eac6a?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHNhdWNlfGVufDB8fDB8fHww")'
    ];
    let currentBgIndex = 0;

    // Function to perform a search ---
    function performSearch(query, isFeelingLucky = false) {
        if (!query) {
            return;
        }

        // Build the URL to call our OWN secure API endpoint
        const apiUrl = `/api/search?q=${encodeURIComponent(query)}`;

        // Use jQuery's AJAX function to make the API call to our server
        $.ajax({
            url: apiUrl,
            method: 'GET',
            success: function (response) {
                // The C# controller passes Google's response directly to us.
                // The logic from here is the same as before.
                if (response.items && response.items.length > 0) {
                    if (isFeelingLucky) {
                        window.location.href = response.items[0].link;
                        return;
                    }
                    displayResults(response.items);
                } else {
                    $('#searchResults').html('<p>No results found for your query.</p>').show();
                }
            },
            error: function (err) {
                console.error("API Error:", err);
                $('#searchResults').html('<p>An error occurred on the server. Please check the console.</p>').show();
            }
        });
    }

    // --- Helper function to display the results in the div ---
    function displayResults(items) {
        const resultsContainer = $('#searchResults');
        resultsContainer.empty();

        $.each(items, function (index, item) {
            const resultHtml = `
                <div class="result-item">
                    <h3>
                        <a href="${item.link}" target="_blank">${item.htmlTitle}</a>
                    </h3>
                    <p>${item.htmlSnippet}</p>
                </div>
            `;
            resultsContainer.append(resultHtml);
        });

        resultsContainer.show();
    }

    // --- Event Handlers for Buttons (These do not need to change) ---

    $('#searchButton').on('click', function () {
        const query = $('#query').val();
        performSearch(query, false);
    });

    $('#query').on('keypress', function (e) {
        if (e.which === 13) {
            $('#searchButton').click();
        }
    });

    $('#luckyButton').on('click', function () {
        const query = $('#query').val();
        performSearch(query, true);
    });

    $('header h1').on('click', function () {
        currentBgIndex = (currentBgIndex + 1) % backgroundImages.length;
        $('body').css('background-image', backgroundImages[currentBgIndex]);
    });

    $('#timeButton').on('click', function () {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const formattedTime = `${hours}:${minutes}`;

        $('#time').text(`The current time is ${formattedTime}`);

        $('#time').dialog({
            modal: true,
            buttons: {
                Ok: function () {
                    $(this).dialog("close");
                }
            }
        });
    });
});