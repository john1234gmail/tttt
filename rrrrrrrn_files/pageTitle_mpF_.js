document.addEventListener('DOMContentLoaded', function() {
    // Cache DOM selectors for layout title elements
    const layoutTitleSelectors = [
        '.content-header h1',
        '#page-title',
        '.page-title',
        '[data-role="page-title"]'
    ];

    // Store reference to layout title element when found
    let layoutTitleElement = null;

    // Debounce function to limit how often updatePageTitle runs
    const debounce = (func, delay) => {
        let timeout;
        return function() {
            clearTimeout(timeout);
            timeout = setTimeout(func, delay);
        };
    };

    // Find layout title element only once and cache it
    function findLayoutTitleElement() {
        if (layoutTitleElement) return layoutTitleElement;

        for (const selector of layoutTitleSelectors) {
            const element = document.querySelector(selector);
            if (element) {
                layoutTitleElement = element;
                return element;
            }
        }
        return null;
    }

    // More efficient page title update function
    function updatePageTitle() {
        // Get the first element with data-title attribute
        const titleElement = document.querySelector('[data-title]');

        if (!titleElement) return;

        const newTitle = titleElement.getAttribute('data-title');
        if (!newTitle || document.title === newTitle) return;

        // Update document title
        document.title = newTitle;

        // Update layout title if it exists
        const layoutTitle = findLayoutTitleElement();
        if (layoutTitle) {
            layoutTitle.textContent = newTitle;
        }
    }

    // Initial update
    updatePageTitle();

    // Debounced version of updatePageTitle to prevent excessive calls
    const debouncedUpdatePageTitle = debounce(updatePageTitle, 100);

    // Set up a more targeted MutationObserver
    const observer = new MutationObserver(function(mutations) {
        // Check if any mutations contain elements with data-title
        let shouldUpdate = false;

        for (const mutation of mutations) {
            // Check added nodes for data-title
            if (mutation.addedNodes.length) {
                for (const node of mutation.addedNodes) {
                    if (node.nodeType === 1) { // Element node
                        if (node.hasAttribute('data-title') || node.querySelector('[data-title]')) {
                            shouldUpdate = true;
                            break;
                        }
                    }
                }
            }

            // Check attributes
            if (!shouldUpdate &&
                mutation.type === 'attributes' &&
                mutation.attributeName === 'data-title') {
                shouldUpdate = true;
            }

            if (shouldUpdate) break;
        }

        if (shouldUpdate) {
            debouncedUpdatePageTitle();
        }
    });

    // Start observing with more targeted parameters
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-title']
    });

    // Tooltip initialization - separate from title functionality
    if (typeof $ === 'function' && typeof $.fn.tooltip === 'function') {
        $('[title]').tooltip();
    }
});
