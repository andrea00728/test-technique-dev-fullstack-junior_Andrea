import { Task } from "./task.model";
import { INITIAL_TASKS } from "./task.data";
import { getBlockedTasksSorted, updateTaskBlockStatus } from "./task.service";

/**
 * demonstration des fonctionnalites
 */

console.log("=== 1. Test du Filtrage et du Tri ===");
const resultats = getBlockedTasksSorted(INITIAL_TASKS);

console.log("Tâches bloquées triées (Priorité puis Nom) :");
resultats.forEach(t => {
    console.log(`- [Prio ${t.priority}] ${t.name} (Projet: ${t.project})`);
});


console.log("\n=== 2. Test de la Mise à Jour avec Validation ===");
const uneTache = new Task("Test Validation", "Interne", 1, false);

try {
    console.log("Tentative de blocage SANS raison (devrait échouer) :");
    /**
     * Uniquement 
     * des espaces
     */
    updateTaskBlockStatus(uneTache, true, "   "); 
} catch (error) {
    if (error instanceof Error) {
        console.error("Erreur capturée :", error.message);
    }
}

try {
    console.log("\nTentative de blocage AVEC raison valide :");
    updateTaskBlockStatus(uneTache, true, "Serveur en maintenance");
    console.log("Succès ! Nouveau statut :", uneTache.isBlocked ? "Bloqué" : "Libre");
    console.log("Raison :", uneTache.blockReason);
} catch (error) {
    console.error("Erreur inattendue");
}
