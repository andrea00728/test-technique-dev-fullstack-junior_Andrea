/**
 * @file script.js
 * @description Logique métier pour l'affichage dynamique et le filtrage des tâches.
 */

// Données statiques des tâches
const tasks = [
    {
        "name": "Configurer le serveur",
        "project": "Implémentation Client A",
        "priority": 1,
        "block_reason": "En attente des accès"
    },
    {
        "name": "Rédiger la documentation",
        "project": "Projet interne",
        "priority": 3,
        "block_reason": "Manque d'informations"
    },
    {
        "name": "Mettre à jour le schéma de données",
        "project": "Implémentation Client B",
        "priority": 2,
        "block_reason": "Décision métier en attente"
    }
];

// Sélection des éléments du DOM
const taskBody = document.getElementById('taskBody');
const searchInput = document.getElementById('searchTask');
const projectFilter = document.getElementById('filterProject');
const noResults = document.getElementById('noResults');

/**
 * Initialise l'application.
 * Remplit le filtre de projet et affiche la table initiale.
 */
function init() {
    populateProjectFilter();
    renderTable(tasks);
    
    // Écouteurs d'événements
    searchInput.addEventListener('input', handleFilters);
    projectFilter.addEventListener('change', handleFilters);
}

/**
 * Génère dynamiquement les options du filtre de projet à partir des données.
 */
function populateProjectFilter() {
    const projects = [...new Set(tasks.map(t => t.project))];
    projects.forEach(project => {
        const option = document.createElement('option');
        option.value = project;
        option.textContent = project;
        projectFilter.appendChild(option);
    });
}

/**
 * Gère la logique de filtrage combinée (Recherche + Projet).
 */
function handleFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedProject = projectFilter.value;

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.name.toLowerCase().includes(searchTerm) || 
                              task.project.toLowerCase().includes(searchTerm);
        const matchesProject = selectedProject === 'all' || task.project === selectedProject;
        
        return matchesSearch && matchesProject;
    });

    renderTable(filteredTasks);
}

/**
 * Affiche les données dans le tableau HTML.
 * @param {Array} data - La liste des tâches à afficher.
 */
function renderTable(data) {
    taskBody.innerHTML = '';
    
    if (data.length === 0) {
        noResults.classList.remove('hidden');
        document.getElementById('taskTable').classList.add('hidden');
        return;
    }

    noResults.classList.add('hidden');
    document.getElementById('taskTable').classList.remove('hidden');

    data.forEach(task => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td><strong>${escapeHTML(task.name)}</strong></td>
            <td>${escapeHTML(task.project)}</td>
            <td><span class="priority-badge priority-${task.priority}">${getPriorityLabel(task.priority)}</span></td>
            <td>${escapeHTML(task.block_reason)}</td>
        `;
        
        taskBody.appendChild(row);
    });
}

/**
 * Retourne un libellé lisible pour la priorité.
 * @param {number} priority - Le niveau de priorité (1, 2, 3).
 * @returns {string}
 */
function getPriorityLabel(priority) {
    switch(priority) {
        case 1: return 'Haute';
        case 2: return 'Moyenne';
        case 3: return 'Basse';
        default: return 'Inconnue';
    }
}

/**
 * Sécurise les chaînes de caractères pour éviter les injections XSS.
 * @param {string} str - La chaîne à échapper.
 * @returns {string}
 */
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Lancement au chargement du DOM
document.addEventListener('DOMContentLoaded', init);
