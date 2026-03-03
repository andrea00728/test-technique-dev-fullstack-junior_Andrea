import { Task } from "./task.model";

/**
 * Jeu de données de tâches statiques initial pour démonstration et tests.
 */
export const INITIAL_TASKS: Task[] = [
    new Task("Configurer le serveur", "Implémentation Client A", 1, true, "En attente des accès"),
    new Task("Rédiger la documentation", "Projet interne", 3, false),
    new Task("Mettre à jour le schéma", "Implémentation Client B", 2, true, "Décision métier en attente"),
    new Task("Corriger le bug #123", "Implémentation Client A", 1, false),
    new Task("Déployer en production", "Projet interne", 1, true, "Validation qualité requise"),
    new Task("Nettoyer le code", "Projet interne", 3, false),
];