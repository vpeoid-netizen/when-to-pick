export const stages = [
  {
    id: "S1",
    name: "Closed bud",
    summary:
      "The starting point of the series. Flowers are still enclosed, lightest in dry mass, and lowest in phenolic equivalents and antioxidant response.",
    detail:
      "Mean length was 17.46 mm and dry mass 0.023 g. Extraction yield was 30.41%. Phenolic equivalents sat at 31.45 mg GAE/g extract, and the DPPH IC₅₀ was 300.43 µg/mL.",
  },
  {
    id: "S2",
    name: "Petals emerging",
    summary:
      "Petals begin to leave the sepals. Biomass, extract yield, and most chemical responses move upward from the closed bud.",
    detail:
      "Phenolic equivalents rose to 35.28 mg GAE/g and ferric reducing power to 278.06 µM Fe²⁺ equivalents. The flower is visibly developing, and the chemistry is already changing.",
  },
  {
    id: "S3",
    name: "Rapid elongation",
    summary:
      "Petals lengthen quickly. Not every measure climbs in a straight line: phenolic equivalents and total antioxidant capacity ease back before the later rise.",
    detail:
      "Phenolic content dipped to 33.25 mg GAE/g and copper-reduction capacity to 73.70 mg TE/g, while flavonoid equivalents and ferric reducing power kept increasing. Maturation is a shift in composition, not a single upward slope.",
  },
  {
    id: "S4",
    name: "Beginning to open",
    summary:
      "The flower starts to open. Phenolic content, flavonoid equivalents, and both reducing-capacity assays move decisively higher.",
    detail:
      "Phenolic equivalents reached 40.15 mg GAE/g and total antioxidant capacity 103.39 mg TE/g. The transition out of rapid elongation is where the later quality gains become clear.",
  },
  {
    id: "S5",
    name: "Petals unrolling",
    summary:
      "Close, but not the tea harvest. Flavonoid equivalents are highest while the petals are still unrolling. The antioxidant measures that matter for tea are still rising.",
    detail:
      "Flavonoid equivalents reached 20.26 mg QE/g extract here, then eased to 17.24 at full opening. DPPH IC₅₀ was already low, at 90.86 µg/mL. Ferric reducing power and total antioxidant capacity had not yet peaked. For antioxidant-oriented tea, wait for the flower to finish opening.",
  },
  {
    id: "S6",
    name: "Fully open",
    summary:
      "The stage to pick for antioxidant tea. Full opening led phenolic equivalents, ferric reducing power, total antioxidant capacity, radical scavenging, extract yield, and dry matter per flower.",
    detail:
      "Phenolic equivalents reached 48.02 mg GAE/g, ferric reducing power 469.77 µM Fe²⁺ equivalents, and total antioxidant capacity 138.21 mg TE/g. DPPH IC₅₀ was lowest at 83.74 µg/mL. This is the bloom to harvest when the tea is chosen for antioxidant performance.",
    mark: "Best for antioxidant tea",
  },
];

export const charts = [
  {
    src: "/media/fig-frap.png",
    width: 682,
    height: 369,
    alt: "Ferric reducing antioxidant power rising from 227.70 at the closed bud to 469.77 at the fully open flower.",
    caption:
      "Ferric reducing power climbed at every stage and was highest in the fully open flower. S6 was significantly stronger than S5.",
  },
  {
    src: "/media/fig-tac.png",
    width: 682,
    height: 369,
    alt: "Total antioxidant capacity rising to 138.21 milligrams of Trolox equivalents per gram at the fully open flower.",
    caption:
      "Total antioxidant capacity nearly doubled from the closed bud and peaked at full opening.",
  },
  {
    src: "/media/fig-dpph-ic50.png",
    width: 682,
    height: 369,
    alt: "DPPH IC50 falling from 300.43 micrograms per milliliter at the closed bud to 83.74 at the fully open flower.",
    caption:
      "A lower IC₅₀ is a stronger radical scavenger. The fully open flower needed the least extract to reach 50% inhibition.",
  },
  {
    src: "/media/fig-dpph-curves.png",
    width: 682,
    height: 369,
    alt: "DPPH radical inhibition curves. The fully open flower, S6, sits above the earlier stages at every concentration.",
    caption:
      "At every concentration tested, the fully open flower quenched more of the DPPH radical than the younger flowers.",
  },
  {
    src: "/media/fig-tpc.png",
    width: 682,
    height: 373,
    alt: "Total phenolic content rising to 48.02 milligrams of gallic acid equivalents per gram at the fully open flower.",
    caption:
      "Phenolic equivalents were richest at full opening, 52.7% above the closed bud.",
  },
  {
    src: "/media/fig-tfc.png",
    width: 3576,
    height: 1958,
    alt: "Total flavonoid content peaking at 20.26 during petal unrolling, then easing to 17.24 at the fully open flower.",
    caption:
      "Flavonoid equivalents peak while the petals are unrolling, then ease at full opening. That earlier peak does not outweigh the antioxidant gains at S6.",
  },
];

export const compoundGroups = [
  {
    title: "The matches that matter for an antioxidant tea",
    compounds: [
      {
        name: "D-Pinitol",
        formula: "C₇H₁₄O₆",
        src: "/media/compounds/d-pinitol.png",
        alt: "Bond-line structure of D-pinitol, a methylated cyclitol, from PubChem.",
        note: "Two tentative matches, 9.02% and 4.86% of integrated area. This methylated cyclitol is the clearest chemical signature of the fully open flower.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/D-pinitol",
      },
      {
        name: "Phenylethyl glucoside",
        formula: "C₁₄H₂₀O₇",
        src: "/media/compounds/phenylethyl-glucoside.png",
        alt: "Bond-line structure of 2-O-[2-(4-hydroxyphenyl)ethyl]-beta-D-glucopyranose, from PubChem.",
        note: "2-O-[2-(4-hydroxyphenyl)ethyl]-β-D-glucopyranose, a minor phenolic glycoside at 0.28% of area. Its phenolic hydroxyl is a plausible redox-active motif.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/67032350",
      },
      {
        name: "Stigmasterol",
        formula: "C₂₉H₄₈O",
        src: "/media/compounds/stigmasterol.png",
        alt: "Bond-line structure of stigmasterol, a plant sterol, from PubChem.",
        note: "A phytosterol match at 0.39% of area. A related sterol signal added another 1.20%. Published cell studies link stigmasterol with oxidative-stress protection.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/stigmasterol",
      },
    ],
  },
  {
    title: "Sugars that fill most of the chromatogram",
    compounds: [
      {
        name: "D-Fructose",
        formula: "C₆H₁₂O₆",
        src: "/media/compounds/d-fructose.png",
        alt: "Bond-line structure of D-fructose, from PubChem.",
        note: "Several fructose-related methoxime peaks run through the middle of the trace and make up the largest share of integrated area.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/D-Fructose",
      },
      {
        name: "Sucrose",
        formula: "C₁₂H₂₂O₁₁",
        src: "/media/compounds/sucrose.png",
        alt: "Bond-line structure of sucrose, from PubChem.",
        note: "The single largest annotated peak, 13.75% of the summed area of the 38 integrated features.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/sucrose",
      },
      {
        name: "D-Glucose",
        formula: "C₆H₁₂O₆",
        src: "/media/compounds/d-glucose.png",
        alt: "Bond-line structure of D-glucose, from PubChem.",
        note: "A glucose-related methoxime contributed 12.99% of area. A neighboring peak was consistent with glucose or galactose.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/D-Glucose",
      },
      {
        name: "D-Sorbitol",
        formula: "C₆H₁₄O₆",
        src: "/media/compounds/d-sorbitol.png",
        alt: "Bond-line structure of D-sorbitol, from PubChem.",
        note: "A sugar-alcohol parent among the representative library matches for the fully open flower.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/D-Sorbitol",
      },
      {
        name: "Glycerol",
        formula: "C₃H₈O₃",
        src: "/media/compounds/glycerol.png",
        alt: "Bond-line structure of glycerol, from PubChem.",
        note: "A small polyol at 4.42% of integrated area, common in plant extracts and among the earlier peaks.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/glycerol",
      },
    ],
  },
  {
    title: "Fatty acids matched in the same extract",
    compounds: [
      {
        name: "Palmitic acid",
        formula: "C₁₆H₃₂O₂",
        src: "/media/compounds/palmitic-acid.png",
        alt: "Bond-line structure of palmitic acid, from PubChem.",
        note: "A saturated fatty acid among the tentative matches from the fully open flower.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/palmitic%20acid",
      },
      {
        name: "Linoleic acid",
        formula: "C₁₈H₃₂O₂",
        src: "/media/compounds/linoleic-acid.png",
        alt: "Bond-line structure of linoleic acid, from PubChem.",
        note: "An omega-6 fatty acid matched in the same stage 6 profile.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/linoleic%20acid",
      },
      {
        name: "α-Linolenic acid",
        formula: "C₁₈H₃₀O₂",
        src: "/media/compounds/linolenic-acid.png",
        alt: "Bond-line structure of alpha-linolenic acid, from PubChem.",
        note: "An omega-3 fatty acid matched alongside linoleic acid.",
        href: "https://pubchem.ncbi.nlm.nih.gov/compound/alpha-linolenic%20acid",
      },
    ],
  },
];

export const comparisons = [
  {
    label: "Dry mass",
    unit: "g / flower",
    s1: "0.023",
    s6: "0.078",
    s1Width: 29.5,
    note: "3.39× more dry matter",
  },
  {
    label: "Phenolic equivalents",
    unit: "mg GAE/g extract",
    s1: "31.45",
    s6: "48.02",
    s1Width: 65.5,
    note: "52.7% higher",
  },
  {
    label: "Ferric reducing power",
    unit: "µM Fe²⁺ equivalents",
    s1: "227.70",
    s6: "469.77",
    s1Width: 48.5,
    note: "106.3% higher",
  },
  {
    label: "Total antioxidant capacity",
    unit: "mg TE/g extract",
    s1: "69.43",
    s6: "138.21",
    s1Width: 50.2,
    note: "99.1% higher",
  },
];

export const bchrdGallery = [
  {
    src: "/media/bchrd-pubmat.jpg",
    alt: "Congratulatory poster for Engr. Kier P. Gasga, first place in oral and poster presentation at the 2026 Bicol Pulse Health Research Contests.",
    caption: "Recognition poster for both professional-category first places",
    feature: true,
  },
  {
    src: "/media/bchrd-04.jpg",
    alt: "Engr. Kier P. Gasga delivering the oral presentation beside a slide on butterfly pea sample preparation.",
    caption: "Oral presentation of the harvest study",
  },
  {
    src: "/media/bchrd-03.jpg",
    alt: "Stage screen introducing Engr. Kier P. Gasga and the study of phenolic composition and antioxidant activity of Clitoria ternatea flowers.",
    caption: "Opening of the oral research presentation",
  },
  {
    src: "/media/bchrd-05.jpg",
    alt: "Poster session at the 2026 Bicol Pulse Health Research Contests, with the butterfly pea poster among neighboring studies.",
    caption: "Poster session during the health research contests",
  },
  {
    src: "/media/bchrd-06.jpg",
    alt: "Engr. Kier P. Gasga holding certificates of recognition in front of the butterfly pea research poster.",
    caption: "Certificates of recognition with the study poster",
  },
  {
    src: "/media/bchrd-01.jpg",
    alt: "Natural Products Research Center delegation on stage at the 2026 Bicol Pulse Health Research Contests, holding certificates and the center banner.",
    caption: "Research center delegation at the awarding program",
  },
  {
    src: "/media/bchrd-02.jpg",
    alt: "Formal group portrait of the Natural Products Research Center delegation at the 2026 Bicol Pulse Health Research Contests.",
    caption: "The delegation after the professional-category awards",
  },
  {
    src: "/media/bchrd-07.jpg",
    alt: "Engr. Kier P. Gasga on stage receiving first place for the oral research presentation, professional category.",
    caption: "First place, oral research presentation",
  },
  {
    src: "/media/bchrd-08.jpg",
    alt: "Engr. Kier P. Gasga on stage receiving first place for the research poster presentation, professional category.",
    caption: "First place, research poster presentation",
  },
];

export const imcGallery = [
  {
    src: "/media/imc-pubmat.jpg",
    alt: "Congratulatory poster naming Engr. Kier P. Gasga Best Paper and Best Presenter in the Biodiversity and Biological Sciences Track.",
    caption: "Recognition poster for Best Paper and Best Presenter",
    feature: true,
  },
  {
    src: "/media/imc-02.jpg",
    alt: "Virtual conference view showing the Best Paper award for the Clitoria ternatea study in the Biodiversity and Biological Sciences track.",
    caption: "Best Paper, announced at the virtual conference",
    screen: true,
  },
  {
    src: "/media/imc-01.jpg",
    alt: "Virtual conference view showing the Best Presenter award for Kier P. Gasga in the Biodiversity and Biological Sciences track.",
    caption: "Best Presenter, Biodiversity and Biological Sciences track",
    screen: true,
  },
];
