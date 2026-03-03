# Partie 1 – Analyse fonctionnelle
## Cas métier : application de calcul automatisé pour la broderie

### 1. Approche globale

La décomposition du problème se fera en cinq étapes majeures, allant de la capture de l'image jusqu'à la restitution des indicateurs métiers.

#### Étapes de traitement :
1.  **Importation et Prétraitement** :
    *   Réception du fichier image (PNG, JPG, etc.).
    *   Nettoyage du bruit numérique et lissage pour faciliter la détection des zones.
    *   Normalisation des dimensions (mise à l'échelle) en fonction de la résolution (DPI) pour assurer la précision des calculs physiques.

2.  **Analyse et Segmentation des Couleurs** :
    *   Identification des couleurs dominantes présentes dans l'image.
    *   Regroupement des pixels par proximité chromatique (quantification de couleurs) pour isoler chaque zone de broderie.
    *   Génération d'un masque binaire par couleur.

3.  **Calcul des Surfaces** :
    *   Comptage des pixels pour chaque groupe de couleur.
    *   Conversion de la surface "pixel" en surface "millimètre carré" ou "centimètre carré" en utilisant les métadonnées de l'image ou une échelle fournie par l'utilisateur.

4.  **Application des Paramètres Métier** :
    *   Intégration de la densité de points (ex: nombre de points par cm²).
    *   Calcul de la longueur de fil théorique nécessaire en incluant une marge de sécurité (pertes, nœuds).

5.  **Restitution du Résultat** :
    *   Affichage d'un tableau récapitulatif : Référence couleur (ex: code Pantone/Madeira), surface calculée, quantité de fil estimée et durée de réalisation estimée.

#### Schéma de flux (Workflow) :
```mermaid
graph TD
    A[Image source] --> B[Nettoyage & Mise à l'échelle]
    B --> C[Segmentation des couleurs]
    C --> D[Masques de couleurs]
    D --> E[Calcul des surfaces]
    E --> F[Application densité/fil]
    F --> G[Rapport final]
```

---

### 2. Modèle de données

Voici une proposition de structure pour représenter les notions clés du projet.

#### Entités principales

| Entité | Champ | Type | Rôle / Description |
| :--- | :--- | :--- | :--- |
| **ProjetBroderie** | `id` | UUID | Identifiant unique du projet. |
| | `nom` | String | Nom donné par l'utilisateur (ex: "Logo Client X"). |
| | `chemin_image` | String | Lien vers le fichier source. |
| | `largeur_reelle` | Float | Largeur physique du projet (en mm). |
| | `hauteur_reelle` | Float | Hauteur physique du projet (en mm). |
| **CouleurZone** | `id` | UUID | Identifiant de la zone de couleur. |
| | `projet_id` | UUID | Clé étrangère vers le projet. |
| | `code_hex` | String | Code couleur détecté (ex: #FF0000). |
| | `nom_fil` | String | Correspondance catalogue (ex: "Classic Red"). |
| | `surface_cm2` | Float | Surface totale calculée pour cette couleur. |
| **Configuration** | `densite_points` | Integer | Nombre de points par cm² (défini par l'utilisateur). |
| | `type_fil` | String | Référence ou épaisseur du fil. |
| | `marge_perte` | Float | Pourcentage de fil supplémentaire (ex: 15%). |

#### Diagramme de classe (Entité-Relation) :
```mermaid
classDiagram
    ProjetBroderie "1" -- "*" CouleurZone : contient
    ProjetBroderie "1" -- "1" Configuration : utilise
    
    class ProjetBroderie {
        +UUID id
        +String nom
        +String chemin_image
        +Float largeur_reelle
        +Float hauteur_reelle
    }
    class CouleurZone {
        +UUID id
        +UUID projet_id
        +String code_hex
        +String nom_fil
        +Float surface_cm2
    }
    class Configuration {
        +Integer densite_points
        +String type_fil
        +Float marge_perte
    }
```

#### Relations :
*   **Un Projet** possède plusieurs **CouleursZones**.
*   **Un Projet** est associé à une **Configuration** spécifique (ou utilise une configuration par défaut).

#### Règles métier :
*   `surface_cm2` doit être strictement supérieure à 0.
*   Le `code_hex` doit être validé par un format standard.
*   La somme des surfaces des couleurs ne peut pas dépasser la surface totale du rectangle englobant (L x H).

---

### 3. Obstacles potentiels et risques

| Risque / Obstacle | Description | Piste de résolution |
| :--- | :--- | :--- |
| **Qualité d'image insuffisante** | Images floues ou pixélisées rendant les contours difficiles à détecter. | Appliquer un filtre de "Denoising" ou demander une résolution minimale (ex: 300 DPI) à l'import. |
| **Mélange de couleurs proches** | Difficulté à distinguer deux nuances de bleu très proches qui devraient être une seule zone. | Implémenter un seuil de tolérance chromatique (Delta E) réglable par l'utilisateur pour fusionner les couleurs similaires. |
| **Dégradés complexes** | La broderie gère mal les dégradés progressifs. | Proposer une étape de simplification ("Posterisation") pour réduire l'image à un nombre fini de couleurs pleines avant le calcul. |
| **Performances sur grands fichiers** | L'analyse pixel par pixel peut être lente sur des images 4K. | Travailler sur une vignette basse résolution pour l'analyse visuelle, puis appliquer les ratios de calcul sur l'image source. |
| **Précision du calcul de fil** | Le passage du fil (dessus/dessous) varie selon le point utilisé. | Intégrer un coefficient multiplicateur basé sur le type de point choisi (bourdon, remplissage, etc.). |
