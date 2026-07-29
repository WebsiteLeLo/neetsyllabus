export type Topic = {
  id: string;
  name: string;
};

export type Unit = {
  id: string;
  number: number;
  name: string;
  topics: Topic[];
};

export type Subject = {
  id: 'physics' | 'chemistry' | 'biology';
  name: string;
  color: string;
  units: Unit[];
};

const parseTopics = (prefix: string, topicsStr: string): Topic[] => {
  return topicsStr.split(', ').map((name, idx) => ({
    id: `${prefix}-${idx + 1}`,
    name: name.trim()
  }));
};

export const SYLLABUS: Subject[] = [
  {
    id: 'physics',
    name: 'Physics',
    color: 'var(--physics)',
    units: [
      {
        id: 'phy-1',
        number: 1,
        name: 'Physics and Measurement',
        topics: parseTopics('phy-1', 'Units of measurements & System of Units, SI Units & fundamental/derived units, Least count & significant figures, Errors in measurements, Dimensions of physical quantities, Dimensional analysis & applications')
      },
      {
        id: 'phy-2',
        number: 2,
        name: 'Kinematics',
        topics: parseTopics('phy-2', 'Frame of reference & motion in straight line, Position-time graph, speed and velocity, Uniform & non-uniform motion & average speed, Uniformly accelerated motion & velocity-time graphs, Scalars & Vectors & vector operations, Unit Vector & Resolution, Relative Velocity, Projectile Motion, Uniform Circular Motion')
      },
      {
        id: 'phy-3',
        number: 3,
        name: 'Laws of Motion',
        topics: parseTopics('phy-3', 'Force & inertia & Newton\'s First Law, Momentum & Newton\'s Second Law & Impulse, Newton\'s Third Law, Conservation of linear momentum & applications, Equilibrium of concurrent forces, Static & Kinetic friction & rolling friction, Dynamics of uniform circular motion & centripetal force, Vehicle on level & banked circular road')
      },
      {
        id: 'phy-4',
        number: 4,
        name: 'Work, Energy and Power',
        topics: parseTopics('phy-4', 'Work done by constant & variable force, Kinetic & potential energies & work-energy theorem, Power, Potential energy of spring & conservation of mechanical energy, Conservative & non-conservative forces, Motion in a vertical circle, Elastic & inelastic collisions in 1D & 2D')
      },
      {
        id: 'phy-5',
        number: 5,
        name: 'Rotational Motion',
        topics: parseTopics('phy-5', 'Centre of mass of two-particle & rigid body systems, Basic concepts of rotational motion, Moment of a force & torque, Angular momentum & conservation, Moment of inertia & radius of gyration, Values of MI for simple geometrical objects, Parallel & perpendicular axes theorems, Equilibrium of rigid bodies, Rotational motion equations & comparison with linear motion')
      },
      {
        id: 'phy-6',
        number: 6,
        name: 'Gravitation',
        topics: parseTopics('phy-6', 'Universal law of gravitation, Acceleration due to gravity & variation with altitude/depth, Kepler\'s laws of planetary motion, Gravitational potential energy & potential, Escape velocity, Motion of a satellite & orbital velocity, Time period & energy of satellite')
      },
      {
        id: 'phy-7',
        number: 7,
        name: 'Properties of Solids and Liquids',
        topics: parseTopics('phy-7', 'Elastic behaviour & stress-strain relationship & Hooke\'s Law, Young\'s modulus & bulk modulus & modulus of rigidity, Pressure in fluid column & Pascal\'s law, Viscosity & Stokes\' law & terminal velocity, Streamline & turbulent flow & critical velocity, Bernoulli\'s principle & applications, Surface energy & surface tension & angle of contact, Applications of surface tension (drops, bubbles, capillary rise), Heat & temperature & thermal expansion, Specific heat capacity & calorimetry & latent heat, Heat transfer — conduction, convection, radiation')
      },
      {
        id: 'phy-8',
        number: 8,
        name: 'Thermodynamics',
        topics: parseTopics('phy-8', 'Thermal equilibrium & zeroth law & concept of temperature, Heat, work & internal energy, First law of thermodynamics & isothermal & adiabatic processes, Second law of thermodynamics & reversible/irreversible processes')
      },
      {
        id: 'phy-9',
        number: 9,
        name: 'Kinetic Theory of Gases',
        topics: parseTopics('phy-9', 'Equation of state of a perfect gas, Kinetic theory assumptions & concept of pressure, Kinetic interpretation of temperature & RMS speed, Degrees of freedom & law of equipartition of energy, Mean free path & Avogadro\'s number')
      },
      {
        id: 'phy-10',
        number: 10,
        name: 'Oscillations and Waves',
        topics: parseTopics('phy-10', 'Periodic motion — time period, frequency, displacement, Simple harmonic motion & its equation & phase, Oscillations of a spring & force constant, Energy in SHM (KE and PE), Simple pendulum & time period derivation, Wave motion — longitudinal & transverse waves, Speed of travelling wave & displacement relation, Principle of superposition & reflection of waves, Standing waves in strings & organ pipes, Fundamental mode & harmonics, Beats')
      },
      {
        id: 'phy-11',
        number: 11,
        name: 'Electrostatics',
        topics: parseTopics('phy-11', 'Electric charges & conservation, Coulomb\'s law & superposition principle, Electric field due to point charge & field lines, Electric dipole & field due to dipole & torque, Electric flux & Gauss\'s law & applications, Electric potential & potential difference, Potential for point charge, dipole & system of charges, Equipotential surfaces, Electrical PE of two point charges & dipole, Conductors, insulators & dielectrics & polarization, Capacitors & capacitance & combinations, Capacitance of parallel plate capacitor with/without dielectric, Energy stored in a capacitor')
      },
      {
        id: 'phy-12',
        number: 12,
        name: 'Current Electricity',
        topics: parseTopics('phy-12', 'Electric current & drift velocity & mobility, Ohm\'s law & electrical resistance, V-I characteristics (ohmic & non-ohmic), Electrical energy, power, resistivity & conductivity, Series & parallel combinations of resistors, Temperature dependence of resistance, Internal resistance & emf of a cell, Combinations of cells, Kirchhoff\'s laws & applications, Wheatstone bridge & metre bridge')
      },
      {
        id: 'phy-13',
        number: 13,
        name: 'Magnetic Effects of Current and Magnetism',
        topics: parseTopics('phy-13', 'Biot-Savart law & circular loop application, Ampere\'s law & applications (wire & solenoid), Force on moving charge in magnetic & electric fields, Force on current-carrying conductor in magnetic field, Force between parallel current-carrying conductors & definition of ampere, Torque on current loop & moving coil galvanometer, Current loop as magnetic dipole & dipole moment, Bar magnet as equivalent solenoid & field lines, Magnetic field due to bar magnet (axial & equatorial), Torque on magnetic dipole in uniform field, Para, dia & ferromagnetic substances & effect of temperature')
      },
      {
        id: 'phy-14',
        number: 14,
        name: 'Electromagnetic Induction and Alternating Currents',
        topics: parseTopics('phy-14', 'Faraday\'s law of electromagnetic induction, Induced emf & current & Lenz\'s law & eddy currents, Self & mutual inductance, Alternating currents & peak & RMS values, Reactance & impedance, LCR series circuit & resonance, Power in AC circuits & wattless current, AC generator & transformer')
      },
      {
        id: 'phy-15',
        number: 15,
        name: 'Electromagnetic Waves',
        topics: parseTopics('phy-15', 'Displacement current, EM waves & characteristics & transverse nature, EM spectrum (radio, microwave, infrared, visible, UV, X-rays, gamma rays), Applications of EM waves')
      },
      {
        id: 'phy-16',
        number: 16,
        name: 'Optics',
        topics: parseTopics('phy-16', 'Reflection of light & spherical mirrors & mirror formula, Refraction at plane & spherical surfaces & thin lens formula, Lens maker\'s formula, Total internal reflection & applications, Magnification & power of a lens, Combination of thin lenses in contact, Refraction through a prism, Microscope & astronomical telescope (reflecting & refracting) & magnifying powers, Wave optics & wavefront & Huygens\' principle, Reflection & refraction using Huygens\' principle, Interference & Young\'s double-slit experiment & fringe width, Coherent sources & sustained interference, Diffraction due to single slit & central maximum width, Polarization & plane-polarized light & Brewster\'s law & Polaroid')
      },
      {
        id: 'phy-17',
        number: 17,
        name: 'Dual Nature of Matter and Radiation',
        topics: parseTopics('phy-17', 'Dual nature of radiation & photoelectric effect, Hertz & Lenard\'s observations & Einstein\'s photoelectric equation, Particle nature of light, Matter waves & de Broglie relation')
      },
      {
        id: 'phy-18',
        number: 18,
        name: 'Atoms and Nuclei',
        topics: parseTopics('phy-18', 'Alpha-particle scattering experiment & Rutherford\'s model, Bohr model & energy levels & hydrogen spectrum, Composition & size of nucleus & atomic masses, Mass-energy relation & mass defect, Binding energy per nucleon & variation with mass number, Nuclear fission & fusion')
      },
      {
        id: 'phy-19',
        number: 19,
        name: 'Electronic Devices',
        topics: parseTopics('phy-19', 'Semiconductors & semiconductor diode & I-V characteristics, Diode as rectifier, I-V characteristics of LED, photodiode, solar cell & Zener diode, Zener diode as voltage regulator, Logic gates (OR, AND, NOT, NAND, NOR)')
      },
      {
        id: 'phy-20',
        number: 20,
        name: 'Experimental Skills',
        topics: parseTopics('phy-20', 'Vernier calipers, Screw gauge, Simple Pendulum experiment, Metre Scale & principle of moments, Young\'s modulus of elasticity experiment, Surface tension of water by capillary rise, Coefficient of viscosity by terminal velocity, Speed of sound using resonance tube, Specific heat capacity (solid & liquid), Resistivity using metre bridge, Resistance using Ohm\'s law, Galvanometer — resistance & figure of merit, Focal length of convex mirror, concave mirror & convex lens, Angle of deviation vs angle of incidence for prism, Refractive index of glass slab, Characteristic curves of p-n junction diode, Zener diode characteristics & breakdown voltage, Identification of Diode, LED, Resistor, Capacitor')
      }
    ]
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    color: 'var(--chemistry)',
    units: [
      {
        id: 'chem-1',
        number: 1,
        name: 'Some Basic Concepts in Chemistry',
        topics: parseTopics('chem-1', 'Matter & its nature & Dalton\'s atomic theory, Concepts of atom, molecule, element & compound, Laws of chemical combination, Atomic & molecular masses & mole concept & molar mass, Percentage composition & empirical & molecular formulae, Chemical equations & stoichiometry')
      },
      {
        id: 'chem-2',
        number: 2,
        name: 'Atomic Structure',
        topics: parseTopics('chem-2', 'Nature of EM radiation & photoelectric effect, Spectrum of hydrogen atom, Bohr model — postulates, energy & radii derivation, Limitations of Bohr\'s model, Dual nature of matter & de Broglie\'s relationship, Heisenberg uncertainty principle, Quantum mechanics — quantum mechanical model of the atom, Atomic orbitals as wave functions & variation of ψ and ψ², Quantum numbers (principal, angular momentum, magnetic) & significance, Shapes of s, p & d orbitals & electron spin, Aufbau principle, Pauli\'s exclusion principle & Hund\'s rule, Electronic configuration & extra stability of half-filled & filled orbitals')
      },
      {
        id: 'chem-3',
        number: 3,
        name: 'Chemical Bonding and Molecular Structure',
        topics: parseTopics('chem-3', 'Kossel-Lewis approach & ionic & covalent bond concepts, Ionic bonding — formation & factors & lattice enthalpy, Covalent bonding — electronegativity & Fajan\'s rule & dipole moment, VSEPR theory & shapes of simple molecules, Valence bond theory & hybridization (s, p, d) & resonance, Molecular Orbital Theory — LCAOs & bonding/antibonding MOs, Sigma & pi bonds & MO electronic configurations, Bond order, bond length & bond energy, Metallic bonding, Hydrogen bonding & applications')
      },
      {
        id: 'chem-4',
        number: 4,
        name: 'Chemical Thermodynamics',
        topics: parseTopics('chem-4', 'System & surroundings & extensive/intensive properties & state functions, Types of processes, First law — work, heat, internal energy & enthalpy, Heat capacity & molar heat capacity & Hess\'s law, Enthalpies of bond dissociation, combustion, formation, atomization, sublimation, phase transition, hydration, ionization & solution, Second law — spontaneity & entropy of universe, Gibbs energy & equilibrium constant')
      },
      {
        id: 'chem-5',
        number: 5,
        name: 'Solutions',
        topics: parseTopics('chem-5', 'Expressing concentration — molality, molarity, mole fraction, % by volume & mass, Vapour pressure of solutions & Raoult\'s law, Ideal & non-ideal solutions, Colligative properties — relative lowering of VP, depression of FP, elevation of BP & osmotic pressure, Determination of molecular mass using colligative properties, Abnormal molar mass & van\'t Hoff factor')
      },
      {
        id: 'chem-6',
        number: 6,
        name: 'Equilibrium',
        topics: parseTopics('chem-6', 'Meaning & concept of dynamic equilibrium, Physical process equilibria (solid-liquid, liquid-gas, solid-gas) & Henry\'s law, Law of chemical equilibrium & Kp & Kc, ΔG & ΔG° in chemical equilibrium, Factors affecting equilibrium — Le Chatelier\'s principle, Ionic equilibrium — weak & strong electrolytes & ionization, Arrhenius, Bronsted-Lowry & Lewis concepts of acids & bases, Acid-base equilibria & ionization constants & ionization of water, pH scale & common ion effect, Hydrolysis of salts & pH, Solubility of sparingly soluble salts & Ksp, Buffer solutions')
      },
      {
        id: 'chem-7',
        number: 7,
        name: 'Redox Reactions and Electrochemistry',
        topics: parseTopics('chem-7', 'Electronic concepts of oxidation & reduction & oxidation number, Balancing of redox reactions, Electrolytic & metallic conduction & molar conductivities, Kohlrausch\'s law & applications, Electrochemical cells — electrolytic & galvanic & electrode types, Electrode potentials & standard electrode potential, Half-cell & cell reactions & EMF of galvanic cell & measurement, Nernst equation & applications, Relationship between cell potential & Gibbs energy, Dry cell & lead accumulator & fuel cells')
      },
      {
        id: 'chem-8',
        number: 8,
        name: 'Chemical Kinetics',
        topics: parseTopics('chem-8', 'Rate of chemical reaction & factors affecting rate, Elementary & complex reactions & order & molecularity, Rate law & rate constant & units, Zero & first-order reactions — differential & integral forms & characteristics & half-lives, Effect of temperature on rate & Arrhenius theory & activation energy, Collision theory of bimolecular gaseous reactions')
      },
      {
        id: 'chem-9',
        number: 9,
        name: 'Classification of Elements and Periodicity',
        topics: parseTopics('chem-9', 'Modern periodic law & present form of periodic table, s, p, d & f block elements, Periodic trends — atomic & ionic radii, Periodic trends — ionization enthalpy & electron gain enthalpy, Periodic trends — valence, oxidation states & chemical reactivity')
      },
      {
        id: 'chem-10',
        number: 10,
        name: 'P-Block Elements',
        topics: parseTopics('chem-10', 'Groups 13-18 general introduction & electronic configuration, General trends in physical & chemical properties across periods & down groups, Unique behaviour of first element in each group (Groups 13-18)')
      },
      {
        id: 'chem-11',
        number: 11,
        name: 'd- and f-Block Elements',
        topics: parseTopics('chem-11', 'Transition elements — introduction & electronic configuration & occurrence, General trends — physical properties & ionization enthalpy & oxidation states, General trends — atomic radii & colour & catalytic behaviour & magnetic properties, Complex formation & interstitial compounds & alloy formation, Preparation, properties & uses of K₂Cr₂O₇ & KMnO₄, Lanthanoids — electronic configuration & oxidation states & lanthanoid contraction, Actinoids — electronic configuration & oxidation states')
      },
      {
        id: 'chem-12',
        number: 12,
        name: 'Co-ordination Compounds',
        topics: parseTopics('chem-12', 'Introduction to coordination compounds & Werner\'s theory, Ligands & coordination number & denticity & chelation, IUPAC nomenclature of mononuclear coordination compounds, Isomerism in coordination compounds, Bonding — valence bond approach & crystal field theory basics, Colour & magnetic properties of coordination compounds, Importance in qualitative analysis, extraction of metals & biological systems')
      },
      {
        id: 'chem-13',
        number: 13,
        name: 'Purification and Characterisation of Organic Compounds',
        topics: parseTopics('chem-13', 'Purification — crystallization & sublimation & distillation & differential extraction & chromatography, Qualitative analysis — detection of N, S, P & halogens, Quantitative analysis — estimation of C, H, N, halogens, S, P, Calculations of empirical & molecular formulae & numerical problems')
      },
      {
        id: 'chem-14',
        number: 14,
        name: 'Some Basic Principles of Organic Chemistry',
        topics: parseTopics('chem-14', 'Tetravalency of carbon & shapes of simple molecules & hybridization, Classification of organic compounds based on functional groups, Homologous series, Isomerism — structural & stereoisomerism, Nomenclature — trivial & IUPAC, Covalent bond fission — homolytic & heterolytic & free radicals, Carbocations & carbanions & stability & electrophiles & nucleophiles, Electronic displacement — inductive effect, electromeric effect, resonance & hyperconjugation, Common organic reaction types — substitution, addition, elimination & rearrangement')
      },
      {
        id: 'chem-15',
        number: 15,
        name: 'Hydrocarbons',
        topics: parseTopics('chem-15', 'Classification & isomerism & IUPAC nomenclature of hydrocarbons, General methods of preparation & properties & reactions, Alkanes — conformations & Sawhorse & Newman projections & halogenation mechanism, Alkenes — geometrical isomerism & electrophilic addition mechanism, Alkene reactions — addition of H₂, halogens, water, HX (Markovnikov\'s & peroxide effect) & ozonolysis & polymerization, Alkynes — acidic character & addition of H₂, halogens, water & HX & polymerization, Aromatic hydrocarbons — benzene structure & aromaticity, Electrophilic substitution — halogenation & nitration & Friedel-Crafts alkylation & acylation, Directive influence of functional group in mono-substituted benzene')
      },
      {
        id: 'chem-16',
        number: 16,
        name: 'Organic Compounds Containing Halogens',
        topics: parseTopics('chem-16', 'General methods of preparation & properties & reactions of haloalkanes & haloarenes, Nature of C-X bond & mechanisms of substitution reactions, Uses & environmental effects of chloroform, iodoform, freons & DDT')
      },
      {
        id: 'chem-17',
        number: 17,
        name: 'Organic Compounds Containing Oxygen',
        topics: parseTopics('chem-17', 'Alcohols — identification of 1°, 2°, 3° & mechanism of dehydration, Phenols — acidic nature & electrophilic substitution (halogenation, nitration, sulphonation) & Reimer-Tiemann reaction, Ethers — structure, Aldehydes & ketones — nature of carbonyl group & nucleophilic addition, Aldehyde/ketone reactions — HCN, NH₃ & derivatives, Grignard reagent, oxidation & reduction (Wolf-Kishner & Clemmensen), Aldol condensation & Cannizzaro reaction & haloform reaction, Chemical tests to distinguish aldehydes & ketones, Carboxylic acids — acidic strength & factors affecting it')
      },
      {
        id: 'chem-18',
        number: 18,
        name: 'Organic Compounds Containing Nitrogen',
        topics: parseTopics('chem-18', 'General methods of preparation, properties, reactions & uses of nitrogen compounds, Amines — nomenclature, classification, structure & basic character, Identification of primary, secondary & tertiary amines & basic character comparison, Diazonium salts — importance in synthetic organic chemistry')
      },
      {
        id: 'chem-19',
        number: 19,
        name: 'Biomolecules',
        topics: parseTopics('chem-19', 'General introduction & importance of biomolecules, Carbohydrates — classification & aldoses & ketoses & monosaccharides (glucose & fructose), Oligosaccharides — sucrose, lactose & maltose, Proteins — α-amino acids & peptide bond & polypeptides, Protein structure (primary, secondary, tertiary, quaternary) & denaturation & enzymes, Vitamins — classification & functions, Nucleic acids — chemical constitution of DNA & RNA & biological functions, Hormones — general introduction')
      },
      {
        id: 'chem-20',
        number: 20,
        name: 'Principles Related to Practical Chemistry',
        topics: parseTopics('chem-20', 'Detection of N, S & halogens in organic compounds, Detection of functional groups — hydroxyl, carbonyl, carboxyl & amino groups, Preparation of inorganic compounds — Mohr\'s salt & potash alum, Preparation of organic compounds — acetanilide, p-nitroacetanilide, aniline yellow & iodoform, Titrimetric exercises — acids, bases & indicators & oxalic acid vs KMnO₄ & Mohr\'s salt vs KMnO₄, Qualitative salt analysis — cations (Pb²⁺, Cu²⁺, Al³⁺, Fe³⁺, Zn²⁺, Ni²⁺, Ca²⁺, Ba²⁺, Mg²⁺, NH₄⁺) & anions (CO₃²⁻, S²⁻, SO₄²⁻, NO₃⁻, NO₂⁻, Cl⁻, Br⁻, I⁻), Enthalpy of solution of CuSO₄ & enthalpy of neutralization, Preparation of lyophilic & lyophobic sols, Kinetic study of iodide ions with H₂O₂')
      }
    ]
  },
  {
    id: 'biology',
    name: 'Biology',
    color: 'var(--biology)',
    units: [
      {
        id: 'bio-1',
        number: 1,
        name: 'Diversity in Living World',
        topics: parseTopics('bio-1', 'What is living & biodiversity & need for classification, Taxonomy & systematics & concept of species & taxonomical hierarchy & binomial nomenclature, Five kingdom classification & Monera — salient features & classification, Protista & Fungi — salient features & classification into major groups, Lichens & viruses & viroids, Plants — algae & bryophytes & pteridophytes & gymnosperms (features & examples), Animals — non-chordate up to phyla level & chordate up to classes level (features & examples)')
      },
      {
        id: 'bio-2',
        number: 2,
        name: 'Structural Organisation in Animals and Plants',
        topics: parseTopics('bio-2', 'Morphology & modifications of flowering plants, Tissues — plant tissues, Anatomy & functions of root, stem, leaf, inflorescence (cymose & racemose), flower, fruit & seed, Families — Malvaceae, Cruciferae, Leguminoseae, Compositae, Graminae, Animal tissues — types & structure, Morphology, anatomy & functions of digestive system of frog, Circulatory, respiratory, nervous & reproductive systems of frog (brief)')
      },
      {
        id: 'bio-3',
        number: 3,
        name: 'Cell Structure and Function',
        topics: parseTopics('bio-3', 'Cell theory & cell as basic unit of life, Structure of prokaryotic & eukaryotic cell, Plant cell & animal cell structure, Cell envelope, cell membrane & cell wall, Cell organelles — endoplasmic reticulum, Golgi bodies, lysosomes & vacuoles, Mitochondria, ribosomes, plastids, microbodies, Cytoskeleton, cilia, flagella & centrioles, Nucleus — nuclear membrane, chromatin & nucleolus, Biomolecules — proteins, carbohydrates, lipids & nucleic acids (structure & function), Enzymes — types, properties, action, classification & nomenclature, Cell cycle, mitosis, meiosis & their significance')
      },
      {
        id: 'bio-4',
        number: 4,
        name: 'Plant Physiology',
        topics: parseTopics('bio-4', 'Photosynthesis as autotrophic nutrition & site of photosynthesis, Pigments involved in photosynthesis, Photochemical & biosynthetic phases of photosynthesis, Cyclic & non-cyclic photophosphorylation & chemiosmotic hypothesis, Photorespiration & C3 & C4 pathways & factors affecting photosynthesis, Respiration — exchange of gases & cellular respiration, Glycolysis & fermentation (anaerobic respiration), TCA cycle & electron transport system (aerobic) & ATP count, Amphibolic pathways & respiratory quotient, Seed germination & phases of plant growth & plant growth rate, Conditions of growth & differentiation, dedifferentiation & redifferentiation, Sequence of developmental processes in plant cell & growth regulators (auxin, gibberellin, cytokinin, ethylene, ABA)')
      },
      {
        id: 'bio-5',
        number: 5,
        name: 'Human Physiology',
        topics: parseTopics('bio-5', 'Respiratory organs in animals & human respiratory system, Mechanism of breathing & regulation & exchange of gases, Transport of gases & regulation of respiration & respiratory volumes, Disorders — asthma, emphysema & occupational respiratory disorders, Composition of blood & blood groups & coagulation, Composition & function of lymph, Human circulatory system — structure of heart & blood vessels, Cardiac cycle & cardiac output & ECG & double circulation, Regulation of cardiac activity & disorders (hypertension, coronary artery disease, angina, heart failure), Modes of excretion — ammonotelism, ureotelism & uricotelism, Human excretory system — structure & function & urine formation & osmoregulation, Regulation of kidney function — renin-angiotensin, ANF, ADH & diabetes insipidus, Role of other organs in excretion & disorders (uraemia, renal failure, calculi, nephritis, dialysis), Types of movement — ciliary, flagellar & muscular, Skeletal muscle — contractile proteins & muscle contraction, Skeletal system & functions & joints, Disorders — myasthenia gravis, tetany, muscular dystrophy, arthritis, osteoporosis & gout, Neuron & nerves & central, peripheral & visceral nervous system, Generation & conduction of nerve impulse, Endocrine glands & hormones & human endocrine system (hypothalamus, pituitary, pineal, thyroid, parathyroid, adrenal, pancreas, gonads), Mechanism of hormone action & role as messengers & regulators, Hypo- & hyperactivity disorders (dwarfism, acromegaly, cretinism, goiter, diabetes, Addison\'s disease)')
      },
      {
        id: 'bio-6',
        number: 6,
        name: 'Reproduction',
        topics: parseTopics('bio-6', 'Flower structure & development of male & female gametophytes, Pollination — types, agencies & examples & outbreeding devices, Pollen-pistil interaction & double fertilization, Post-fertilization — endosperm & embryo development & seed & fruit formation, Special modes — apomixis, parthenocarpy & polyembryony, Significance of seed & fruit formation, Male & female reproductive systems in humans, Microscopic anatomy of testis & ovary, Gametogenesis — spermatogenesis & oogenesis, Menstrual cycle & fertilization & embryo development to blastocyst & implantation, Pregnancy & placenta formation & parturition & lactation, Reproductive health & prevention of STDs, Birth control — need, methods, contraception & MTP, Amniocentesis & infertility & assisted reproductive technologies (IVF, ZIFT, GIFT)')
      },
      {
        id: 'bio-7',
        number: 7,
        name: 'Genetics and Evolution',
        topics: parseTopics('bio-7', 'Mendelian inheritance, Deviations from Mendelism — incomplete dominance, co-dominance, multiple alleles & blood group inheritance & pleiotropy, Polygenic inheritance & chromosome theory of inheritance, Sex determination in humans, birds & honey bee, Linkage & crossing over & sex-linked inheritance (haemophilia, colour blindness), Mendelian disorders — thalassemia & chromosomal disorders (Down\'s, Turner\'s & Klinefelter\'s syndromes), Search for genetic material & DNA as genetic material & structure of DNA & RNA, DNA packaging & replication & central dogma, Transcription & genetic code & translation, Gene expression & regulation — lac operon, Genome & human genome project & DNA fingerprinting, Origin of life & biological evolution & evidences (paleontology, comparative anatomy, embryology, molecular), Darwin\'s contribution & modern synthetic theory of evolution, Mechanisms — variation (mutation & recombination) & natural selection (types), Gene flow & genetic drift & Hardy-Weinberg\'s principle, Adaptive radiation & human evolution')
      },
      {
        id: 'bio-8',
        number: 8,
        name: 'Biology and Human Welfare',
        topics: parseTopics('bio-8', 'Health & disease & pathogens & parasites causing human diseases, Malaria, filariasis, ascariasis, typhoid, pneumonia, common cold, amoebiasis, ringworm, dengue & chikungunya, Basic concepts of immunology & vaccines, Cancer & HIV & AIDS, Adolescence & drug, alcohol & tobacco abuse, Microbes in household food processing & industrial production, Microbes in sewage treatment & energy generation, Microbes as biocontrol agents & biofertilizers')
      },
      {
        id: 'bio-9',
        number: 9,
        name: 'Biotechnology and Its Applications',
        topics: parseTopics('bio-9', 'Principles of biotechnology & genetic engineering (recombinant DNA technology), Application in health — human insulin & vaccine production & gene therapy, Genetically modified organisms — Bt crops & transgenic animals, Biosafety issues — biopiracy & patents')
      },
      {
        id: 'bio-10',
        number: 10,
        name: 'Ecology and Environment',
        topics: parseTopics('bio-10', 'Organisms & environment & population interactions (mutualism, competition, predation, parasitism), Population attributes — growth, birth rate, death rate & age distribution, Ecosystem — patterns, components, productivity & decomposition, Energy flow & pyramids of number, biomass & energy, Biodiversity — concept & patterns & importance, Loss of biodiversity & biodiversity conservation, Hotspots & endangered organisms & extinction & Red Data Book, Biosphere reserves, national parks & sanctuaries & sacred groves')
      }
    ]
  }
];
