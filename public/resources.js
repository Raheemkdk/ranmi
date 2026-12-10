async function getResources(address, category) {

    const url = 'https://places.googleapis.com/v1/places:searchText';

    const response = await fetch(url, {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': process.env.GOOGLE_PLACES_API_KEY,
            'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.googleMapsUri'
        },

        body: JSON.stringify({
            textQuery: `${category} near ${address}`,
            pageSize: 5
        })
    });

    const data = await response.json();

    if (!response.ok) {
        console.error(data);
        throw new Error('Failed to retrieve resources');
    }

    return data.places || [];
}

const resourcesSection = document.getElementById('resourcesSection');

const address = resourcesSection.dataset.address;

const buttons = document.querySelectorAll('[data-category]');

const results = document.getElementById('resourceResults');


buttons.forEach(button => {

    button.addEventListener('click', async () => {

        const category = button.dataset.category;

        results.textContent = 'Loading resources...';

        try {

            const params = new URLSearchParams({
                address: address,
                category: category
            });

            const response = await fetch(`/api/resources?${params}`);

            if (!response.ok) {
                throw new Error('Failed to load resources');
            }

            const resources = await response.json();

            results.replaceChildren();

            if (resources.length === 0) {
                results.textContent = 'No resources found.';
                return;
            }

            resources.forEach(resource => {

                const card = document.createElement('div');
                card.classList.add('resourceCard');

                const name = document.createElement('h3');
                name.textContent = resource.displayName.text;

                const location = document.createElement('p');
                location.textContent = resource.formattedAddress;

                const link = document.createElement('a');
                link.href = resource.googleMapsUri;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.textContent = 'View on Google Maps';

                card.append(name, location, link);

                results.appendChild(card);

            });

        } catch (error) {

            console.error(error);

            results.textContent = 'Unable to load resources.';

        }

    });

});

module.exports = getResources;