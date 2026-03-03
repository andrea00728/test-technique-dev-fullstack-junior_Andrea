/**
 * Représente une tâche dans le système.
 */
export class Task {
    /**
     * @param name Nom de la tâche
     * @param project Projet auquel la tâche appartient
     * @param priority Priorité de la tâche (les chiffres plus bas indiquent une priorité plus élevée)
     * @param isBlocked Indique si la tâche est actuellement bloquée
     * @param blockReason Raison du blocage (obligatoire si isBlocked est true)
     */
    constructor(
        public name: string,
        public project: string,
        public priority: number,
        public isBlocked: boolean = false,
        public blockReason: string | null = null
    ) { }

    /**
     * Retourne une représentation textuelle de la tâche pour le débogage.
     */
    public toString(): string {
        return `Task(name='${this.name}', project='${this.project}', priority=${this.priority}, isBlocked=${this.isBlocked}, blockReason=${this.blockReason})`;
    }
}
