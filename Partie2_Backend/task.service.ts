import { Task } from "./task.model";

/**
 * Récupère une liste de tâches bloquées, triées par priorité (croissante),
 * puis par nom (alphabétique) comme tri secondaire.
 * 
 * @param tasks - La collection de tâches à filtrer et trier.
 * @returns Un nouveau tableau contenant uniquement les tâches bloquées, triées.
 */
export function getBlockedTasksSorted(tasks: Task[]): Task[] {
    return tasks
        .filter(task => task.isBlocked)
        .slice() // Cloner pour éviter toute mutation si sort se comportait différemment, bien que filter crée déjà un nouveau tableau
        .sort((a, b) => {
            // Tri primaire : Priorité (croissante)
            if (a.priority !== b.priority) {
                return a.priority - b.priority;
            }
            // Tri secondaire : Nom (alphabétique)
            return a.name.localeCompare(b.name);
        });
}


/**
 * Met à jour le statut de blocage d'une tâche avec une validation rigoureuse.
 * 
 * @param task - La tâche à mettre à jour.
 * @param isBlocked - Le nouveau statut de blocage.
 * @param blockReason - La raison du blocage (requise si isBlocked est true).
 * @throws {Error} Si isBlocked est true mais qu'aucune raison de blocage valide n'est fournie.
 */
export function updateTaskBlockStatus(
    task: Task,
    isBlocked: boolean,
    blockReason: string | null = null
): void {
    if (isBlocked && (!blockReason?.trim())) {
        throw new Error("Une raison de blocage non vide est obligatoire lorsqu'une tâche est marquée comme bloquée.");
    }

    task.isBlocked = isBlocked;
    task.blockReason = isBlocked ? blockReason : null;
}