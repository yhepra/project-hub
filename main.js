document.addEventListener('DOMContentLoaded', () => {
  const projectContainer = document.getElementById('project-container');

  // Fungsi untuk mengambil data proyek
  async function loadProjects() {
    try {
      const response = await fetch('projects.json');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const projects = await response.json();
      renderProjects(projects);
      
    } catch (error) {
      console.error('Gagal mengambil data proyek:', error);
      projectContainer.innerHTML = `
        <div class="col-span-full text-center text-red-500 p-4">
          <p>Maaf, gagal memuat data proyek.</p>
          <p class="text-sm text-gray-400">${error.message}</p>
        </div>
      `;
    }
  }

  // Fungsi untuk merender HTML kartu proyek
  function renderProjects(projects) {
    projectContainer.innerHTML = ''; // Bersihkan container (loading state)

    projects.forEach(project => {
      // Generate badge HTML untuk setiap teknologi
      const techStackHtml = project.tech
        .map(tech => `<span class="inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full mr-2 mb-1">${tech}</span>`)
        .join('');

      // Template Kartu Proyek
      const projectCard = `
        <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border border-gray-100">
          
          <!-- Icon/Thumbnail Area -->
          <div class="h-48 overflow-hidden border-b border-gray-100">
            <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover transition-transform duration-300 hover:scale-110">
          </div>

          <div class="p-6 flex flex-col flex-grow">
            <!-- Judul Proyek -->
            <h3 class="text-xl font-bold text-gray-800 mb-2">${project.title}</h3>
            
            <!-- Deskripsi -->
            <p class="text-gray-600 text-sm mb-4 flex-grow">${project.description}</p>
            
            <!-- Tech Stack -->
            <div class="mb-6 flex flex-wrap">
              ${techStackHtml}
            </div>
            
            <!-- Tombol Action -->
            <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="text-center w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
              Lihat Project &rarr;
            </a>
          </div>
        </div>
      `;

      // Masukkan ke dalam container
      projectContainer.innerHTML += projectCard;
    });
  }

  // Jalankan fungsi
  loadProjects();
});