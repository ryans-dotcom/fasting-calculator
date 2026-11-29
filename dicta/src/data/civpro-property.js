export default [
  {
    id: 'civpro-jurisdiction',
    subject: 'Civil Procedure',
    prompt: 'Name a type of jurisdiction',
    learn: 'A court needs both subject-matter jurisdiction (power over the type of case) and personal jurisdiction (power over the parties). Federal subject-matter jurisdiction rests mainly on federal questions (28 U.S.C. §1331) and diversity of citizenship (§1332), extended by supplemental jurisdiction (§1367).',
    ignore: ['jurisdiction'],
    answers: `
1 Subject-matter jurisdiction | subject matter | smj
1 Personal jurisdiction | personal | in personam | pj
1 Diversity jurisdiction | diversity | diversity of citizenship
1 Federal question jurisdiction | federal question | arising under
2 Original jurisdiction | original
2 Appellate jurisdiction | appellate
2 Supplemental jurisdiction | supplemental
2 General jurisdiction | general | general personal jurisdiction
2 Specific jurisdiction | specific | specific personal jurisdiction
3 In rem jurisdiction | in rem
3 Quasi in rem jurisdiction | quasi in rem
3 Exclusive jurisdiction | exclusive
3 Concurrent jurisdiction | concurrent
3 Long-arm jurisdiction | long arm | long arm statute
4 Pendent jurisdiction | pendent
4 Ancillary jurisdiction | ancillary
4 Admiralty jurisdiction | admiralty | maritime jurisdiction | maritime
4 Universal jurisdiction | universal
4 Territorial jurisdiction | territorial
4 Removal jurisdiction | removal
5 Tag jurisdiction | transient jurisdiction | tag | transient presence
5 Limited jurisdiction | courts of limited jurisdiction
5 Pendent party jurisdiction | pendent party
5 Protective jurisdiction
5 Extraterritorial jurisdiction | extraterritorial
5 Alienage jurisdiction | alienage
5 CAFA jurisdiction | class action fairness act | minimal diversity
5 Continuing jurisdiction | continuing exclusive jurisdiction
`,
  },
  {
    id: 'civpro-motions',
    subject: 'Civil Procedure',
    prompt: 'Name a motion a party can file in a civil case',
    learn: 'Rule 12(b) lists seven defenses that can be raised by motion: lack of subject-matter jurisdiction, lack of personal jurisdiction, improper venue, insufficient process, insufficient service of process, failure to state a claim, and failure to join a required party. Summary judgment (Rule 56) asks whether there is any genuine dispute of material fact.',
    ignore: ['motion', 'for', 'to'],
    answers: `
1 Motion to dismiss | dismiss | 12b6 | 12 b 6 | rule 12b6
1 Summary judgment | msj | rule 56
2 Motion to compel | compel | compel discovery
2 Change of venue | transfer venue | transfer | venue transfer | motion to transfer venue
2 Motion in limine | in limine
2 Judgment on the pleadings | 12c | rule 12c
2 Default judgment | default
2 Preliminary injunction | temporary restraining order | tro | injunction
3 New trial | motion for new trial | rule 59
3 Judgment as a matter of law | jmol | directed verdict | rule 50
3 Judgment notwithstanding the verdict | jnov | renewed jmol
3 Protective order
3 Sanctions | rule 11 sanctions | rule 11
3 Remand | motion to remand
3 Lack of personal jurisdiction | 12b2
3 Lack of subject-matter jurisdiction | 12b1
3 Improper venue | 12b3
4 More definite statement | 12e
4 Motion to strike | strike | 12f
4 Forum non conveniens
4 Relief from judgment | rule 60 | 60b | vacate judgment | set aside judgment
4 Leave to amend | amend | motion to amend
4 Intervention | intervene | rule 24
4 Class certification | certify class | rule 23
4 Stay | stay proceedings | motion to stay
5 Insufficient process | 12b4
5 Insufficient service of process | 12b5 | insufficient service
5 Failure to join a required party | 12b7 | failure to join | joinder
5 Reconsideration | motion for reconsideration
5 Quash subpoena | quash | motion to quash
5 Recusal | disqualify judge | recuse
5 Consolidation | consolidate
5 Remittitur
5 Additur
5 Bifurcation | bifurcate | sever
5 Substitution of parties | substitute
5 Interpleader
`,
  },
  {
    id: 'civpro-discovery',
    subject: 'Civil Procedure',
    prompt: 'Name a discovery device or tool',
    learn: 'The Federal Rules provide five core devices: depositions (Rules 30–32), interrogatories (Rule 33), requests for production (Rule 34), physical and mental examinations (Rule 35), and requests for admission (Rule 36). Required initial disclosures come under Rule 26(a). Rule 45 subpoenas reach non-parties.',
    ignore: ['request', 'requests', 'for'],
    answers: `
1 Deposition | depositions | deposing
1 Interrogatories | interrogatory | rogs
2 Requests for production | production | document requests | request for documents | rfp | production of documents
2 Requests for admission | admission | admissions | rfa
2 Subpoena | subpoena duces tecum | subpoenas
3 Physical or mental examination | medical examination | ime | independent medical exam | rule 35 | mental examination | physical examination
3 Initial disclosures | mandatory disclosures | disclosures
3 Expert reports | expert disclosures | expert discovery
4 E-discovery | electronic discovery | esi | electronically stored information
4 Inspection of land | entry onto land | site inspection | inspection
4 Deposition upon written questions | written deposition
4 Rule 30(b)(6) deposition | 30b6 | corporate representative deposition
5 Letters rogatory | letter rogatory | letters of request
5 Pre-suit deposition | rule 27 | perpetuate testimony
5 Privilege log
5 Norwich Pharmacal order | norwich pharmacal
5 Hague Evidence Convention | hague convention
5 Section 1782 | 28 usc 1782 | 1782
`,
  },
  {
    id: 'civpro-cases',
    subject: 'Civil Procedure',
    prompt: 'Name a famous civil procedure case',
    learn: 'Pennoyer v. Neff (1878) tied personal jurisdiction to territorial power. International Shoe (1945) replaced that with “minimum contacts” and “fair play and substantial justice”. Erie (1938) requires federal courts in diversity cases to apply state substantive law.',
    answers: `
1 International Shoe Co. v. Washington | international shoe
1 Pennoyer v. Neff | pennoyer
1 Erie Railroad Co. v. Tompkins | erie | erie v tompkins
2 World-Wide Volkswagen Corp. v. Woodson | world wide volkswagen | volkswagen
2 Bell Atlantic Corp. v. Twombly | twombly
2 Ashcroft v. Iqbal | iqbal
2 Hanna v. Plumer | hanna
3 Celotex Corp. v. Catrett | celotex
3 Burger King Corp. v. Rudzewicz | burger king
3 Asahi Metal Industry Co. v. Superior Court | asahi
3 Shaffer v. Heitner | shaffer
3 Mullane v. Central Hanover Bank & Trust Co. | mullane
3 Louisville & Nashville Railroad Co. v. Mottley | mottley
3 Swift v. Tyson
3 Hickman v. Taylor
3 Strawbridge v. Curtiss
3 Conley v. Gibson | conley
4 Anderson v. Liberty Lobby | liberty lobby
4 Matsushita Electric v. Zenith Radio | matsushita
4 Daimler AG v. Bauman | daimler
4 Goodyear Dunlop Tires Operations v. Brown | goodyear
4 J. McIntyre Machinery v. Nicastro | mcintyre | nicastro
4 Ford Motor Co. v. Montana Eighth Judicial District Court | ford v montana | ford motor
4 Bristol-Myers Squibb Co. v. Superior Court | bristol myers squibb | bristol myers
4 Burnham v. Superior Court | burnham
4 United Mine Workers v. Gibbs | gibbs | umw v gibbs
4 Owen Equipment & Erection Co. v. Kroger | kroger
4 Hertz Corp. v. Friend | hertz
4 Piper Aircraft Co. v. Reyno | piper aircraft | piper
4 Guaranty Trust Co. v. York | guaranty trust
4 Klaxon Co. v. Stentor Electric | klaxon
4 Wal-Mart Stores v. Dukes | wal mart v dukes | walmart v dukes | dukes
4 Walden v. Fiore | walden
4 Hess v. Pawloski | hess
5 Byrd v. Blue Ridge Rural Electric Cooperative | byrd v blue ridge
5 Mas v. Perry
5 Grable & Sons Metal Products v. Darue Engineering | grable
5 Mallory v. Norfolk Southern Railway | mallory
5 Shady Grove Orthopedic Associates v. Allstate | shady grove
5 Calder v. Jones | calder
5 Kulko v. Superior Court | kulko
5 McGee v. International Life Insurance | mcgee
5 Hanson v. Denckla | hanson
5 Exxon Mobil Corp. v. Allapattah Services | allapattah
5 Semtek International v. Lockheed Martin | semtek
5 Parklane Hosiery Co. v. Shore | parklane
5 Taylor v. Sturgell
5 Gasperini v. Center for Humanities | gasperini
5 Hansberry v. Lee | hansberry
5 Amchem Products v. Windsor | amchem
5 Connecticut v. Doehr | doehr
5 Fuentes v. Shevin | fuentes
5 Carnival Cruise Lines v. Shute | carnival cruise
`,
  },
  {
    id: 'property-estates',
    subject: 'Property',
    prompt: 'Name a present possessory estate in land',
    learn: 'The fee simple absolute is the largest estate. Defeasible fees (determinable, subject to condition subsequent, and subject to executory limitation) can end on a stated event. Life estates last for a life. Leaseholds (term of years, periodic tenancy, tenancy at will, tenancy at sufferance) are the non-freehold estates.',
    ignore: ['estate'],
    answers: `
1 Fee simple absolute | fee simple | fee simple absolute
1 Life estate
2 Fee tail
2 Leasehold | lease
3 Fee simple determinable | determinable fee
3 Fee simple subject to condition subsequent | condition subsequent | fee on condition subsequent
3 Term of years | tenancy for years | fixed term tenancy
3 Defeasible fee | defeasible fee simple | fee simple defeasible
4 Life estate pur autre vie | pur autre vie | life estate for the life of another
4 Fee simple subject to executory limitation | executory limitation | subject to an executory interest
4 Periodic tenancy | month to month tenancy | periodic estate | year to year tenancy
4 Tenancy at will | estate at will
4 Tenancy at sufferance | holdover tenancy | estate at sufferance
5 Fee simple conditional
5 Life estate determinable
5 Commonhold
5 Freehold
`,
  },
  {
    id: 'property-future-interests',
    subject: 'Property',
    prompt: 'Name a future interest in property',
    learn: 'There are three future interests retained by the grantor: the reversion, the possibility of reverter, and the right of entry (power of termination). Interests created in a grantee are remainders (vested or contingent) and executory interests (shifting or springing). The Rule Against Perpetuities polices contingent remainders and executory interests.',
    answers: `
1 Remainder
1 Reversion
2 Vested remainder | indefeasibly vested remainder
2 Contingent remainder
2 Executory interest
3 Possibility of reverter
3 Right of entry | power of termination | right of reentry | right of re entry
3 Shifting executory interest | shifting interest
3 Springing executory interest | springing interest
4 Vested remainder subject to open | subject to open | vested subject to open | vested subject to partial divestment
4 Vested remainder subject to complete divestment | subject to divestment | vested subject to divestment | vested subject to complete divestment
5 Alternative contingent remainders
5 Reversionary interest
5 Remainder for life
5 Power of appointment
`,
  },
  {
    id: 'property-concurrent-easements',
    subject: 'Property',
    prompt: 'Name a way an easement can be created',
    learn: 'Easements can be express (by grant or reservation) or arise by operation of law: implied from prior use (quasi-easement), by necessity, by prescription (open, notorious, continuous, adverse use for the statutory period), or by estoppel. Restatement (Third) adds easements by plat or map in some states.',
    ignore: ['easement', 'by', 'creation'],
    answers: `
1 Express grant | express | grant | written agreement | deed
1 Necessity | easement by necessity | way of necessity
1 Prescription | prescriptive easement | prescriptive
2 Implication | implied easement | implied from prior use | prior use | quasi easement | implied
2 Express reservation | reservation | reserved
3 Estoppel | easement by estoppel | irrevocable license
4 Condemnation | eminent domain | taking
4 Plat | map | subdivision plat | easement by plat | reference to a plat
5 Statute | statutory easement
5 Dedication | public dedication | implied dedication
5 Custom | customary rights | doctrine of custom
5 Lost modern grant | doctrine of lost modern grant
5 Wheeldon v. Burrows | rule in wheeldon v burrows
5 Section 62 of the Law of Property Act | section 62 | lpa section 62
`,
  },
  {
    id: 'property-co-ownership',
    subject: 'Property',
    prompt: 'Name a form of concurrent ownership or a feature of it',
    learn: 'A joint tenancy needs the four unities of time, title, interest and possession, and carries a right of survivorship. A tenancy in common needs only unity of possession and has no survivorship. A tenancy by the entirety is a joint tenancy between spouses that creditors of one spouse alone cannot reach.',
    ignore: ['unity', 'of', 'tenancy'],
    answers: `
1 Joint tenancy | joint tenants | joint tenancy with right of survivorship | jtwros | joint
1 Tenancy in common | tenants in common | in common
2 Tenancy by the entirety | by the entirety | tenancy by the entireties | entireties
2 Right of survivorship | survivorship
2 Community property
3 Partition | partition action | partition in kind | partition by sale
3 Unity of possession | possession
3 Unity of title | title
3 Unity of interest | interest
3 Unity of time | time
4 Severance | sever
4 Ouster
4 Coparcenary | coparceners
4 Tenancy in partnership | partnership property
5 Strawman conveyance | straw man | straw man conveyance
5 Contribution | accounting | duty to account
5 Unity of person :: Required for tenancy by the entirety
`,
  },
  {
    id: 'property-adverse-possession',
    subject: 'Property',
    prompt: 'Name a requirement for adverse possession',
    learn: 'The usual mnemonic is “OCEAN”: Open and notorious, Continuous, Exclusive, Adverse (hostile), aNd actual possession, all for the statutory period. Some states also require color of title, good faith, or payment of property taxes.',
    answers: `
1 Open and notorious | open | notorious | visible
1 Continuous | continuity | uninterrupted
1 Hostile | adverse | hostility | without permission | under claim of right | claim of right
2 Exclusive | exclusivity
2 Actual possession | actual | physical possession | possession
2 Statutory period | time period | statute of limitations | for the statutory period | duration
4 Color of title
4 Payment of property taxes | paying taxes | taxes | payment of taxes
5 Good faith | good faith belief
5 Tacking | privity :: Lets successive possessors combine their time
5 Intent to possess | animus possidendi
5 Peaceable | without force
`,
  },
  {
    id: 'property-famous-cases',
    subject: 'Property',
    prompt: 'Name a famous property law case',
    learn: 'Pierson v. Post (1805) asked who owns a hunted fox: the pursuer or the one who killed it. The court said first possession requires actual capture. Johnson v. M’Intosh (1823) adopted the “discovery doctrine”. Penn Central (1978) set the balancing test for regulatory takings.',
    answers: `
1 Pierson v. Post | pierson | fox case
1 Kelo v. City of New London | kelo
2 Johnson v. M’Intosh | johnson v mintosh | mintosh
2 Penn Central Transportation Co. v. New York City | penn central
2 Shelley v. Kraemer | shelley v kraemer
3 Lucas v. South Carolina Coastal Council | lucas
3 Armory v. Delamirie | armory | chimney sweep case
3 Javins v. First National Realty | javins
3 Village of Euclid v. Ambler Realty | euclid | euclid v ambler
3 Spur Industries v. Del E. Webb Development | spur industries | spur v del webb | del webb
3 Pennsylvania Coal Co. v. Mahon | penn coal | pennsylvania coal | mahon
3 Moore v. Regents of the University of California | moore v regents
3 Tulk v. Moxhay
3 Stambovsky v. Ackley | haunted house case | stambovsky
4 Popov v. Hayashi | popov | barry bonds baseball case
4 Hannah v. Peel
4 Van Valkenburgh v. Lutz | van valkenburgh
4 State v. Shack | shack
4 Boomer v. Atlantic Cement | boomer
4 Nollan v. California Coastal Commission | nollan
4 Dolan v. City of Tigard | dolan
4 Loretto v. Teleprompter Manhattan CATV | loretto
4 Jacque v. Steenberg Homes | jacque
4 Sommer v. Kridel
4 Ghen v. Rich
4 Keeble v. Hickeringill | keeble
4 United States v. Causby | causby
4 Jee v. Audley
4 Hadacheck v. Sebastian | hadacheck
4 Street v. Mountford
4 Stack v. Dowden
5 Miller v. Schoene
5 Hawaii Housing Authority v. Midkiff | midkiff
5 Berman v. Parker
5 Poletown Neighborhood Council v. Detroit | poletown
5 Hinman v. Pacific Air Transport | hinman
5 Pruneyard Shopping Center v. Robins | pruneyard
5 Nahrstedt v. Lakeside Village | nahrstedt
5 Neponsit Property Owners’ Association v. Emigrant Industrial Savings Bank | neponsit
5 Brown v. Lober
5 Garner v. Gerrish
5 Haslem v. Lockwood
5 Eads v. Brazelton
5 Kendall v. Ernest Pestana | ernest pestana
5 Cedar Point Nursery v. Hassid | cedar point
5 Sheetz v. County of El Dorado | sheetz
5 Tyler v. Hennepin County | tyler v hennepin
5 Koontz v. St. Johns River Water Management District | koontz
5 Palazzolo v. Rhode Island | palazzolo
5 Fontainebleau Hotel v. Forty-Five Twenty-Five | fontainebleau
5 Prah v. Maretti
5 Eyerman v. Mercantile Trust | eyerman
5 Marvin M. Brandt Revocable Trust v. United States | brandt
`,
  },
  {
    id: 'property-deeds-covenants',
    subject: 'Property',
    prompt: 'Name a type of deed, or a covenant of title in a deed',
    learn: 'A general warranty deed carries six covenants. The three present covenants are seisin, right to convey, and against encumbrances. The three future covenants are quiet enjoyment, warranty, and further assurances. A special warranty deed warrants only against the grantor’s own acts. A quitclaim deed warrants nothing.',
    ignore: ['deed', 'of', 'against'],
    answers: `
1 Quitclaim deed | quitclaim | quit claim
1 General warranty deed | general warranty | warranty deed
2 Special warranty deed | special warranty | limited warranty deed
2 Grant deed | grant
2 Covenant of seisin | seisin | seizin
2 Covenant of quiet enjoyment | quiet enjoyment
3 Covenant of warranty | general warranty covenant | covenant of general warranty
3 Covenant against encumbrances | encumbrances | against encumbrances
3 Covenant of right to convey | right to convey
3 Deed of trust | trust deed
3 Transfer-on-death deed | transfer on death | tod deed | beneficiary deed
4 Covenant of further assurances | further assurances
4 Bargain and sale deed | bargain and sale
4 Executor’s deed | executors deed | administrators deed | personal representatives deed
4 Sheriff’s deed | sheriffs deed
4 Tax deed
4 Gift deed
4 Correction deed | corrective deed | scriveners affidavit
4 Fiduciary deed | trustees deed
5 Lady Bird deed | enhanced life estate deed | lady bird
5 Interspousal transfer deed | interspousal deed
5 Deed in lieu of foreclosure | deed in lieu
5 Life estate deed
5 Sheriff’s deed upon foreclosure | trustees deed upon sale
5 Indenture
5 Feoffment | feoffment with livery of seisin | livery of seisin
`,
  },
]
