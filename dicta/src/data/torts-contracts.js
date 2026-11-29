// Answer DSL: "<tier 1-5> Canonical | alias | alias :: note"
// Tier 1 = what most people say first. Tier 5 = the deep cut.

export default [
  {
    id: 'torts-intentional',
    subject: 'Torts',
    prompt: 'Name an intentional tort',
    learn: 'The classic seven intentional torts are battery, assault, false imprisonment, IIED, trespass to land, trespass to chattels and conversion. Many courts also treat fraud, malicious prosecution and the privacy torts as intentional wrongs.',
    answers: `
1 Battery
1 Assault
2 False imprisonment
2 Intentional infliction of emotional distress | IIED | outrage | emotional distress
2 Trespass to land | trespass | land trespass
3 Conversion
3 Trespass to chattels | chattel trespass
3 Fraud | deceit | fraudulent misrepresentation | intentional misrepresentation
3 Defamation | libel | slander
4 Malicious prosecution
4 Abuse of process
4 Intrusion upon seclusion | intrusion
4 Tortious interference with contract | tortious interference | interference with contract | inducing breach of contract
5 Alienation of affections
5 Criminal conversation
5 Wrongful institution of civil proceedings
5 Spoliation of evidence | spoliation
5 Interference with prospective economic advantage | interference with business expectancy | interference with prospective advantage
5 Appropriation of name or likeness | misappropriation of likeness | appropriation
`,
  },
  {
    id: 'torts-negligence-elements',
    subject: 'Torts',
    prompt: 'Name an element a plaintiff must prove for negligence',
    learn: 'Negligence is usually stated as four elements: duty, breach, causation and damages. Causation splits into actual cause (but-for causation) and proximate cause (legal cause, or foreseeability).',
    answers: `
1 Duty | duty of care
1 Breach | breach of duty | breach of the duty of care
1 Damages | harm | injury | actual damages | damage
2 Causation | cause
3 Proximate cause | legal cause | foreseeability | remoteness
4 Actual cause | cause in fact | factual causation | but for causation | but for cause
5 Standard of care | reasonable person standard :: Breach is measured against it
`,
  },
  {
    id: 'torts-negligence-defenses',
    subject: 'Torts',
    prompt: 'Name a defense (or partial defense) to negligence',
    learn: 'Most US states use comparative negligence, which reduces recovery by the plaintiff’s share of fault. A handful still use contributory negligence, where any fault by the plaintiff bars recovery. Assumption of risk, immunities and limitation periods round out the field.',
    answers: `
1 Comparative negligence | comparative fault | pure comparative negligence | modified comparative negligence
1 Contributory negligence
1 Assumption of risk | assumption of the risk | primary assumption of risk | secondary assumption of risk | volenti non fit injuria | volenti
2 Statute of limitations | limitations | time bar
3 Sovereign immunity | governmental immunity | crown immunity
3 Waiver | release | exculpatory clause | liability waiver
4 Statute of repose
4 Charitable immunity
4 Good Samaritan law | good samaritan statute | good samaritan
4 Last clear chance :: Strictly a plaintiff’s answer to contributory negligence
5 Intrafamily immunity | spousal immunity | parental immunity | interspousal immunity
5 Illegality | ex turpi causa | wrongful conduct rule | in pari delicto
5 Superseding cause | intervening cause | novus actus interveniens
5 Firefighter’s rule | fireman’s rule | firefighters rule
`,
  },
  {
    id: 'torts-intentional-defenses',
    subject: 'Torts',
    prompt: 'Name a defense to an intentional tort',
    learn: 'Consent is the master defense to battery. The privileges of self-defense, defense of others and defense of property all require reasonable force. Necessity lets you damage property to avert greater harm, but private necessity still requires you to pay for the damage (Vincent v. Lake Erie).',
    answers: `
1 Consent | implied consent | express consent
1 Self-defense | self defence | self defense
2 Defense of others | defence of others | defense of third parties
2 Defense of property | defence of property
2 Necessity | public necessity | private necessity
4 Shopkeeper’s privilege | merchant’s privilege | shopkeepers privilege | merchants privilege
4 Recapture of chattels | recovery of property | hot pursuit
4 Authority of law | arrest privilege | privilege of arrest | legal authority | lawful arrest
4 Discipline | parental discipline | reasonable chastisement
5 Justification | privilege
5 Re-entry onto land | reentry | recapture of land
`,
  },
  {
    id: 'torts-strict-liability',
    subject: 'Torts',
    prompt: 'Name something that can trigger strict liability in tort',
    learn: 'Strict liability imposes responsibility without fault. Its core cases are abnormally dangerous activities (Restatement (Second) §519–520), wild animals, domestic animals with known dangerous propensities, defective products, and the escape of dangerous things (Rylands v. Fletcher).',
    answers: `
1 Abnormally dangerous activity | ultrahazardous activity | abnormally dangerous activities | ultrahazardous activities
1 Defective products | products liability | product liability | defective product
1 Wild animals | keeping wild animals | wild animal
2 Blasting | explosives | use of explosives | dynamite
3 Dangerous dog | dog bite | domestic animal with dangerous propensities | known dangerous propensity | vicious dog
3 Toxic chemicals | hazardous waste | toxic waste | storing toxic chemicals
4 Trespassing livestock | livestock trespass | cattle trespass
4 Escape of dangerous things | rylands v fletcher | non natural use of land
4 Nuclear energy | radioactive materials | nuclear power
5 Crop dusting | aerial spraying | pesticide spraying
5 Fumigation
5 Storage of flammable liquids | storing gasoline | flammable liquids
5 Vicarious liability | respondeat superior :: Liability without personal fault
`,
  },
  {
    id: 'torts-famous-cases',
    subject: 'Torts',
    prompt: 'Name a famous torts case',
    learn: 'Palsgraf (1928) shaped proximate cause and duty. Donoghue v. Stevenson (1932) created the modern “neighbour principle”. Carroll Towing (1947) gave us the Hand formula, B < PL.',
    answers: `
1 Palsgraf v. Long Island Railroad | palsgraf
1 Donoghue v. Stevenson | snail in the bottle | donoghue
2 Liebeck v. McDonald’s Restaurants | mcdonalds coffee case | hot coffee case | liebeck v mcdonalds | liebeck
2 Rylands v. Fletcher
2 MacPherson v. Buick Motor Co. | macpherson v buick
3 United States v. Carroll Towing Co. | carroll towing
3 Summers v. Tice
3 Vosburg v. Putney
3 Garratt v. Dailey
3 Escola v. Coca-Cola Bottling Co. | escola v coca cola
3 Tarasoff v. Regents of the University of California | tarasoff
3 Byrne v. Boadle
3 Katko v. Briney
4 Greenman v. Yuba Power Products | greenman
4 Vincent v. Lake Erie Transportation Co. | vincent v lake erie
4 Ploof v. Putnam
4 Li v. Yellow Cab Co. | li v yellow cab
4 Sindell v. Abbott Laboratories | sindell
4 Ybarra v. Spangard
4 Wagon Mound | overseas tankship v morts dock | the wagon mound
4 In re Polemis
4 Dillon v. Legg
4 Brown v. Kendall
4 Hadley v. Baxendale :: Strictly a contracts case — damages for breach
5 Fisher v. Carrousel Motor Hotel | fisher v carrousel
5 I de S et Ux v. W de S | i de s v w de s
5 Tuberville v. Savage
5 Bird v. Jones
5 Courvoisier v. Raymond
5 Mohr v. Williams
5 Hammontree v. Jenner
5 Thing v. La Chusa
5 Kinsman Transit | petition of kinsman transit
5 Andrews v. United Airlines
5 Caparo Industries v. Dickman | caparo
5 Hedley Byrne v. Heller | hedley byrne
5 Bolam v. Friern Hospital Management Committee | bolam
5 New York Times v. Sullivan :: The landmark defamation case
`,
  },
  {
    id: 'torts-damages',
    subject: 'Remedies',
    prompt: 'Name a type of damages a court can award',
    learn: 'Compensatory damages make the plaintiff whole: general damages (such as pain and suffering) and special damages (such as medical bills). Punitive damages punish. Nominal damages vindicate a right with no real loss. In contract, the main measures are expectation, reliance and restitution.',
    answers: `
1 Compensatory damages | compensatory | actual damages
1 Punitive damages | punitive | exemplary damages | exemplary
2 Nominal damages | nominal
2 Pain and suffering | non economic damages | noneconomic damages
3 Expectation damages | expectation | benefit of the bargain
3 Consequential damages | consequential
3 Liquidated damages | liquidated
3 Special damages | special
3 General damages | general
3 Economic damages | lost wages | lost earnings
4 Reliance damages | reliance
4 Incidental damages | incidental
4 Treble damages | treble | trebled damages
4 Statutory damages | statutory
4 Restitution damages | restitutionary damages | restitution | disgorgement
5 Hedonic damages | loss of enjoyment of life | hedonic
5 Presumed damages | presumed
5 Aggravated damages
5 Loss of consortium | consortium
5 Prejudgment interest
`,
  },
  {
    id: 'torts-privacy',
    subject: 'Torts',
    prompt: 'Name a tort that protects privacy or reputation',
    learn: 'William Prosser’s four privacy torts are intrusion upon seclusion, appropriation of name or likeness, public disclosure of private facts, and false light. Defamation, in the form of libel or slander, protects reputation.',
    answers: `
1 Defamation
1 Libel
1 Slander
2 Invasion of privacy
3 Intrusion upon seclusion | intrusion
3 False light | false light invasion of privacy
3 Public disclosure of private facts | disclosure of private facts | publication of private facts | public disclosure
3 Appropriation of name or likeness | misappropriation of likeness | appropriation | appropriation of likeness
4 Right of publicity
4 Breach of confidence
5 Injurious falsehood | trade libel | commercial disparagement | product disparagement | slander of title
5 Misuse of private information
5 Defamation per se | libel per se | slander per se
`,
  },
  {
    id: 'contracts-elements',
    subject: 'Contracts',
    prompt: 'Name an element of a valid contract',
    learn: 'The classic formation requirements are offer, acceptance and consideration, which together show mutual assent. Validity also requires capacity and a legal purpose. English law adds an intention to create legal relations (Balfour v. Balfour).',
    answers: `
1 Offer
1 Acceptance
1 Consideration
2 Mutual assent | meeting of the minds | agreement | assent | consensus ad idem
2 Capacity | legal capacity | competent parties
3 Legality | legal purpose | lawful purpose | lawful object | legal object
4 Intention to create legal relations | intent to be bound | intent to create legal relations
4 Certainty of terms | definiteness | certainty | definite terms
5 Writing | statute of frauds :: Only for certain contracts
5 Bargained for exchange
5 Genuine consent | free consent | real consent
`,
  },
  {
    id: 'contracts-defenses',
    subject: 'Contracts',
    prompt: 'Name a defense to enforcement of a contract',
    learn: 'Defenses that attack formation include lack of consideration, the statute of frauds and incapacity. Defenses that attack assent include mistake, misrepresentation, duress and undue influence. Defenses based on public policy include unconscionability and illegality. Some defenses excuse performance after formation: impossibility, impracticability and frustration of purpose.',
    answers: `
1 Fraud | fraudulent inducement | fraud in the inducement
1 Duress | economic duress
1 Mistake | mutual mistake | unilateral mistake | common mistake
2 Statute of frauds
2 Misrepresentation
2 Unconscionability | unconscionable | procedural unconscionability | substantive unconscionability
2 Illegality | illegal contract | illegal purpose
2 Incapacity | lack of capacity | infancy | minority | being a minor | mental incapacity | intoxication
3 Undue influence
3 Impossibility | impossibility of performance
3 Frustration of purpose | frustration
3 Lack of consideration | no consideration | failure of consideration
3 Impracticability | commercial impracticability
4 Public policy | contrary to public policy | against public policy
4 Statute of limitations
4 Waiver
4 Accord and satisfaction
5 Laches
5 Novation
5 Non est factum
5 Unclean hands
5 Release
5 Prior material breach | material breach | first breach
5 Failure of a condition | condition precedent | failure of condition
`,
  },
  {
    id: 'contracts-statute-of-frauds',
    subject: 'Contracts',
    prompt: 'Name a type of contract that falls within the Statute of Frauds',
    learn: 'The mnemonic is MY LEGS: Marriage, contracts that can’t be performed within one Year, Land, Executor or administrator promises, Guarantees (suretyship), and Sale of goods for $500 or more (UCC §2-201). These need a signed writing to be enforceable.',
    answers: `
1 Sale of land | real estate | land | real property | interest in land | land sale | sale of real estate | real property contracts
1 Contracts not performable within one year | one year | cannot be performed within one year | more than one year | over a year | year
2 Sale of goods over 500 | sale of goods | goods over 500 | 500 | goods
2 Suretyship | guarantee | guaranty | promise to pay debt of another | answer for the debt of another | surety
3 Marriage | in consideration of marriage | promise in consideration of marriage | prenup | prenuptial agreement
3 Executor | executor promise | administrator promise | executor or administrator | executors promise to pay estate debts
4 Leases over one year | long term lease | lease longer than a year | lease
5 Agency to sell land | equal dignities | equal dignity
5 Securities | investment securities
5 Commission for real estate broker | brokerage agreement | real estate commission
5 Loan commitments | credit agreements | lending agreement
`,
  },
  {
    id: 'contracts-famous-cases',
    subject: 'Contracts',
    prompt: 'Name a famous contracts case',
    learn: 'Hadley v. Baxendale (1854) limits recovery to foreseeable damages. Carlill v. Carbolic Smoke Ball (1893) held that a unilateral offer can be made to the whole world. Lucy v. Zehmer (1954) applies the objective theory: a “joke” contract scribbled on a bar receipt was still binding.',
    answers: `
1 Hadley v. Baxendale | hadley
1 Carlill v. Carbolic Smoke Ball Co. | carlill | carbolic smoke ball
2 Lucy v. Zehmer
2 Hawkins v. McGee | hairy hand case | hairy hand
2 Leonard v. Pepsico | pepsi harrier jet case | harrier jet
3 Raffles v. Wichelhaus | peerless | the peerless
3 Sherwood v. Walker | rose of aberlone | cow case
3 Jacob & Youngs v. Kent | reading pipe case
3 Hamer v. Sidway
3 Williams v. Walker-Thomas Furniture Co. | walker thomas
3 Taylor v. Caldwell
3 Krell v. Henry | coronation case
3 Balfour v. Balfour
4 Peevyhouse v. Garland Coal & Mining Co. | peevyhouse
4 Lefkowitz v. Great Minneapolis Surplus Store | lefkowitz
4 Mills v. Wyman
4 Webb v. McGowin
4 Dickinson v. Dodds
4 Hoffman v. Red Owl Stores | red owl
4 Wood v. Lucy, Lady Duff-Gordon | wood v lucy | lady duff gordon
4 ProCD v. Zeidenberg | procd
4 Groves v. John Wunder Co.
4 Alaska Packers’ Association v. Domenico | alaska packers
4 Ricketts v. Scothorn
4 Drennan v. Star Paving Co. | drennan
4 Kirksey v. Kirksey
4 Central London Property Trust v. High Trees House | high trees
4 Stilk v. Myrick
4 Foakes v. Beer
5 Batsakis v. Demotsis
5 Feinberg v. Pfeiffer Co.
5 Parker v. Twentieth Century-Fox Film Corp. | shirley maclaine case | parker v 20th century fox
5 Rockingham County v. Luten Bridge Co. | luten bridge
5 Frigaliment Importing Co. v. B.N.S. International Sales Corp. | frigaliment | what is chicken
5 Pacific Gas & Electric Co. v. G.W. Thomas Drayage | pg and e v thomas drayage | thomas drayage
5 Hill v. Gateway 2000 | hill v gateway
5 Embry v. Hargadine, McKittrick Dry Goods Co. | embry
5 Allegheny College v. National Chautauqua County Bank | allegheny college
5 Pharmaceutical Society of Great Britain v. Boots | boots case
5 Williams v. Roffey Bros | williams v roffey
5 Ever-Tite Roofing Corp. v. Green | ever tite
5 Sullivan v. O’Connor
`,
  },
  {
    id: 'contracts-remedies',
    subject: 'Remedies',
    prompt: 'Name a remedy for breach of contract',
    learn: 'The default remedy is expectation damages, which put the injured party where performance would have. Equity steps in with specific performance when money is inadequate, as with land or unique goods. Rescission unwinds the deal. Restitution prevents unjust enrichment.',
    answers: `
1 Damages | money damages | monetary damages | compensatory damages
1 Specific performance
2 Expectation damages | expectation | benefit of the bargain
2 Rescission | rescind | cancellation
3 Restitution
3 Reliance damages | reliance
3 Injunction | injunctive relief
3 Liquidated damages
3 Consequential damages
4 Reformation
4 Quantum meruit
4 Incidental damages
4 Nominal damages
5 Cover :: UCC §2-712 — buy substitute goods and recover the difference
5 Market price damages | contract market differential | market differential
5 Replevin
5 Lost profits | lost volume seller
5 Declaratory judgment | declaratory relief | declaration
5 Resale damages | resale
`,
  },
  {
    id: 'contracts-ucc-articles',
    subject: 'Commercial Law',
    prompt: 'Name an article of the Uniform Commercial Code (by number or subject)',
    learn: 'The UCC covers 1 General Provisions, 2 Sales, 2A Leases, 3 Negotiable Instruments, 4 Bank Deposits and Collections, 4A Funds Transfers, 5 Letters of Credit, 6 Bulk Transfers (mostly repealed), 7 Documents of Title, 8 Investment Securities, 9 Secured Transactions, and 12 Controllable Electronic Records (added in 2022).',
    ignore: ['article', 'ucc', 'uniform commercial code'],
    answers: `
1 Article 2 — Sales | 2 | sales | sale of goods
1 Article 9 — Secured Transactions | 9 | secured transactions | security interests | secured transaction
2 Article 3 — Negotiable Instruments | 3 | negotiable instruments | commercial paper | checks and notes
2 Article 1 — General Provisions | 1 | general provisions
3 Article 2A — Leases | 2a | leases | leases of goods
3 Article 4 — Bank Deposits and Collections | 4 | bank deposits | bank deposits and collections | bank collections
4 Article 5 — Letters of Credit | 5 | letters of credit | letter of credit
4 Article 7 — Documents of Title | 7 | documents of title | bills of lading | warehouse receipts
4 Article 8 — Investment Securities | 8 | investment securities | securities
5 Article 4A — Funds Transfers | 4a | funds transfers | wire transfers | fund transfers
5 Article 6 — Bulk Transfers | 6 | bulk transfers | bulk sales
5 Article 12 — Controllable Electronic Records | 12 | controllable electronic records | digital assets
`,
  },
  {
    id: 'remedies-equitable',
    subject: 'Remedies',
    prompt: 'Name an equitable remedy or an equitable defense',
    learn: 'Equity developed in the English Court of Chancery to fill gaps in the common law. Its remedies act on the person: injunctions, specific performance, rescission, reformation and constructive trusts. Its defenses include laches and unclean hands, under the maxim “he who comes into equity must come with clean hands”.',
    answers: `
1 Injunction | permanent injunction | preliminary injunction | temporary restraining order | tro
1 Specific performance
2 Rescission
2 Laches
2 Unclean hands | clean hands
3 Constructive trust
3 Reformation | rectification
3 Estoppel | equitable estoppel | promissory estoppel
3 Accounting | account of profits | accounting for profits
4 Equitable lien
4 Unjust enrichment | restitution
4 Quiet title
4 Waiver
5 Subrogation | equitable subrogation
5 Interpleader
5 Receivership | appointment of a receiver | receiver
5 Cancellation of instruments | cancellation
5 Acquiescence
5 Election of remedies
5 Marshaling | marshalling of assets
5 Cy pres
5 Equitable tolling
5 Anton Piller order | search order
5 Mareva injunction | freezing order | freezing injunction
`,
  },
]
