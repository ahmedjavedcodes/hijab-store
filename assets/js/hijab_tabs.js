const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Reset all tabs
        tabs.forEach(btn => btn.classList.remove('bg-pink-500', 'text-white'));
        tabs.forEach(btn => btn.classList.add('bg-slate-300', 'text-gray-800'));

        // Hide all contents
        contents.forEach(content => content.classList.add('hidden'));

        // Activate clicked tab
        tab.classList.remove('bg-slate-300', 'text-gray-800');
        tab.classList.add('bg-pink-500', 'text-white');

        // Show related content
        document.getElementById(tab.dataset.target).classList.remove('hidden');
    });
});