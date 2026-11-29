export default [
  {
    id: 'wills-requirements',
    subject: 'Wills & Trusts',
    prompt: 'Name a requirement for a valid will',
    learn: 'A typical attested will must be in writing, signed by the testator, and witnessed by two people. The testator must have testamentary capacity and testamentary intent. Many states also accept holographic wills (handwritten and signed by the testator) without witnesses, and the Uniform Probate Code’s harmless-error rule can save defective execution.',
    answers: `
1 Writing | in writing | written
1 Signature | signed | testators signature | signed by the testator
1 Witnesses | two witnesses | witnessed | attestation | attested
2 Testamentary capacity | capacity | sound mind | of sound mind | mental capacity
2 Testamentary intent | intent | animus testandi
2 Legal age | age 18 | 18 | adult | age of majority | over 18
3 Voluntariness | free of undue influence | no undue influence | free will | no duress | voluntary
3 Notarization | notarized | self proving affidavit :: Not usually required, but makes a will self-proving
4 Publication | declaring it as a will | publication to witnesses
4 Signature at the end | subscription | signed at the end
4 Presence | witnesses sign in the testators presence | conscious presence | line of sight
5 Knowledge and approval
5 Holographic will requirements | handwriting | material provisions in testators handwriting
5 Disinterested witnesses | interested witness | supernumerary witness
`,
  },
  {
    id: 'trusts-types',
    subject: 'Wills & Trusts',
    prompt: 'Name a type of trust',
    learn: 'Trusts can be classified by when they take effect (inter vivos or testamentary), by whether they can be changed (revocable or irrevocable), and by purpose (charitable, spendthrift, special needs). Constructive and resulting trusts are created by courts as remedies or presumed from intent.',
    ignore: ['trust', 'trusts'],
    answers: `
1 Revocable trust | revocable | revocable living trust
1 Irrevocable trust | irrevocable
1 Living trust | living | inter vivos trust | inter vivos
2 Testamentary trust | testamentary
2 Charitable trust | charitable | charitable remainder trust | charitable lead trust | crt
2 Spendthrift trust | spendthrift
2 Special needs trust | special needs | supplemental needs trust
3 Constructive trust | constructive
3 Resulting trust | resulting
3 Discretionary trust | discretionary
3 Blind trust | blind
3 Express trust | express
3 Land trust | land
4 Totten trust | totten | payable on death account | pod account
4 Asset protection trust | asset protection | domestic asset protection trust | offshore trust
4 Dynasty trust | dynasty | perpetual trust
4 Pet trust | pet | honorary trust | honorary
4 Grantor retained annuity trust | grat
4 Qualified terminable interest property trust | qtip | qtip trust
4 Irrevocable life insurance trust | ilit | life insurance trust
4 Bypass trust | credit shelter trust | ab trust | family trust
4 Generation-skipping trust | generation skipping | gst trust
4 Grantor trust | intentionally defective grantor trust | idgt
4 Pour-over trust | pour over
5 Secret trust | half secret trust | semi secret trust | fully secret trust
5 Purpose trust | non charitable purpose trust
5 Massachusetts business trust | business trust | statutory trust | delaware statutory trust | dst
5 Support trust | support
5 Qualified personal residence trust | qprt
5 Medicaid trust | medicaid asset protection trust
5 Bare trust | simple trust | nominee trust
5 Protective trust
5 Unit trust | unit investment trust
5 Rabbi trust
5 Crummey trust | crummey
5 Quistclose trust | quistclose
5 Voting trust
`,
  },
  {
    id: 'wills-doctrines',
    subject: 'Wills & Trusts',
    prompt: 'Name a doctrine in the law of wills or estates',
    learn: 'Ademption: a specific gift fails if the item is gone. Lapse: a gift fails if the beneficiary dies first, unless an anti-lapse statute saves it for the beneficiary’s descendants. Dependent relative revocation disregards a revocation that rested on a mistaken assumption. The slayer rule bars a killer from inheriting from their victim.',
    answers: `
1 Rule against perpetuities | rap | perpetuities
1 Undue influence
2 Lapse | lapsed gift
2 Anti-lapse | antilapse | anti lapse statute
2 Slayer rule | slayer statute | forfeiture rule
2 Intestacy | intestate succession | intestacy rules
2 Elective share | spousal elective share | forced share | right of election
3 Ademption | ademption by extinction
3 Abatement
3 Advancement | advancements
3 Pretermitted heir | omitted child | omitted heir | pretermitted child
3 Omitted spouse | pretermitted spouse
3 Cy pres
3 Holographic will | holographic
3 Codicil
3 Per stirpes | per capita | by representation
4 Dependent relative revocation | drr
4 Incorporation by reference
4 Acts of independent significance | facts of independent significance | independent significance
4 Harmless error | dispensing power
4 Substantial compliance
4 Integration
4 Republication by codicil | republication
4 Revival
4 Satisfaction | ademption by satisfaction
4 Exoneration | exoneration of liens
4 No-contest clause | in terrorem clause | no contest clause | in terrorem
4 Insane delusion
5 Rule in Shelley’s Case | shelleys case
5 Doctrine of worthier title | worthier title
5 Rule in Wild’s Case | wilds case
5 Rule of convenience | class closing rule
5 Probate exception
5 Interested witness | purging statute
5 Hotchpot | hotchpot rule
5 Simultaneous death | uniform simultaneous death act | 120 hour rule | commorientes
5 Equitable deviation | deviation
5 Claflin doctrine | claflin v claflin | material purpose doctrine
5 Saunders v. Vautier | rule in saunders v vautier
5 Wait and see | wait and see doctrine
5 Fertile octogenarian | unborn widow | slothful executor | precocious toddler | magic gravel pit
`,
  },
  {
    id: 'biz-entities',
    subject: 'Business Law',
    prompt: 'Name a type of business entity',
    learn: 'An LLC combines limited liability with pass-through taxation and flexible management. A C corporation is taxed at the entity level. An S corporation passes income through to its shareholders but limits who those shareholders can be. Partners in a general partnership face unlimited personal liability.',
    ignore: ['company', 'business'],
    answers: `
1 Limited liability company | llc
1 Corporation | c corporation | c corp | corp | incorporated
1 Sole proprietorship | sole proprietor | sole trader
2 General partnership | partnership | gp
2 S corporation | s corp | subchapter s
2 Limited partnership | lp
2 Nonprofit corporation | nonprofit | not for profit | 501c3 | charity
3 Limited liability partnership | llp
3 Benefit corporation | b corp | public benefit corporation | pbc
3 Cooperative | co op | coop
3 Professional corporation | pc | professional association | professional llc | pllc
3 Joint venture | jv
4 Limited liability limited partnership | lllp
4 Close corporation | closely held corporation | closely held
4 Series LLC | series limited liability company
4 Public limited company | plc
4 Private limited company | ltd | limited company
4 Business trust | statutory trust | massachusetts business trust
4 Holding company
5 Low-profit limited liability company | l3c
5 Unincorporated nonprofit association | unincorporated association
5 Community interest company | cic
5 Societas Europaea | se | european company
5 Gesellschaft mit beschrankter Haftung | gmbh
5 DAO LLC | decentralized autonomous organization | dao
5 Real estate investment trust | reit
5 Professional limited liability partnership | pllp
5 Social purpose corporation | spc
5 Cell company | protected cell company
`,
  },
  {
    id: 'biz-delaware-doctrines',
    subject: 'Business Law',
    prompt: 'Name a corporate law doctrine, duty, or standard of review',
    learn: 'Directors owe a duty of care and a duty of loyalty, with good faith and oversight (Caremark) treated as part of loyalty. Courts defer to board decisions under the business judgment rule, unless conflicts trigger entire fairness review or a takeover triggers enhanced scrutiny (Unocal, Revlon).',
    answers: `
1 Business judgment rule | bjr | business judgment
1 Duty of care
1 Duty of loyalty
1 Fiduciary duty | fiduciary duties
2 Piercing the corporate veil | veil piercing | alter ego | pierce the veil
2 Entire fairness | entire fairness review
2 Duty of good faith | good faith
2 Corporate opportunity | corporate opportunity doctrine
3 Revlon | revlon duties | revlon mode
3 Unocal | unocal test | enhanced scrutiny | unocal standard
3 Caremark | oversight duty | duty of oversight | caremark claims
3 Ultra vires
3 Duty of candor | duty of disclosure | candor
3 Derivative suit | derivative action | shareholder derivative suit
3 Demand futility | demand requirement
4 Aronson test | aronson
4 Zapata | zapata test | special litigation committee
4 Blasius | blasius standard
4 Corwin cleansing | corwin | cleansing
4 MFW | kahn v mfw | mfw framework
4 Weinberger | weinberger v uop
4 Smith v. Van Gorkom | van gorkom
4 Poison pill | shareholder rights plan
4 Appraisal rights | appraisal | dissenters rights
4 De facto corporation | corporation by estoppel
4 Exculpation clause | exculpation | 102b7 | raincoat provision
4 Indemnification
5 Zuckerberg test | zuckerberg | united food v zuckerberg
5 Schnell v. Chris-Craft | schnell | inequitable action
5 Moran v. Household | moran
5 Sinclair Oil | sinclair oil v levien
5 Rule 10b-5 | 10b5
5 Entrenchment | entrenchment doctrine
5 Waste | corporate waste
5 Promoter liability | promoter
5 Trust fund doctrine
5 Duty of obedience
5 Controlling stockholder | controller | controlling shareholder
5 Section 220 | books and records | inspection rights
5 Internal affairs doctrine | internal affairs
5 Oppression | shareholder oppression
5 Reverse veil piercing
5 Foss v. Harbottle | rule in foss v harbottle | proper plaintiff rule
`,
  },
  {
    id: 'biz-famous-cases',
    subject: 'Business Law',
    prompt: 'Name a famous corporate or securities law case',
    learn: 'Dodge v. Ford (1919) said a corporation exists primarily to profit its shareholders. Meinhard v. Salmon (1928) gave us Cardozo’s “the punctilio of an honor the most sensitive”. Smith v. Van Gorkom (1985) held directors liable for an uninformed sale, and prompted Delaware’s §102(b)(7).',
    answers: `
1 Dodge v. Ford Motor Co. | dodge v ford
1 Meinhard v. Salmon | meinhard
2 Smith v. Van Gorkom | van gorkom
2 Revlon v. MacAndrews & Forbes | revlon
2 Unocal Corp. v. Mesa Petroleum | unocal
2 SEC v. W.J. Howey Co. | howey | howey test
3 In re Caremark International | caremark
3 Walkovszky v. Carlton | walkovszky
3 Shlensky v. Wrigley | shlensky | wrigley
3 Salomon v. Salomon & Co. | salomon v salomon | salomon
3 Basic Inc. v. Levinson | basic v levinson
3 Weinberger v. UOP | weinberger
3 Aronson v. Lewis | aronson
3 In re Walt Disney Co. Derivative Litigation | disney | in re disney
3 Paramount Communications v. QVC Network | paramount v qvc | qvc
3 Paramount Communications v. Time Inc. | paramount v time | time warner case
4 Guth v. Loft | guth
4 Sinclair Oil Corp. v. Levien | sinclair oil
4 Kamin v. American Express | kamin
4 Zapata Corp. v. Maldonado | zapata
4 Moran v. Household International | moran
4 Stone v. Ritter
4 Marchand v. Barnhill | marchand | blue bell case
4 Francis v. United Jersey Bank | francis
4 Donahue v. Rodd Electrotype | donahue
4 Wilkes v. Springside Nursing Home | wilkes
4 Chiarella v. United States | chiarella
4 Dirks v. SEC | dirks
4 United States v. O’Hagan | ohagan
4 Escott v. BarChris Construction | barchris
4 Corwin v. KKR Financial Holdings | corwin
4 Tornetta v. Musk | tornetta | musk pay package case
4 Foss v. Harbottle
5 Santa Fe Industries v. Green | santa fe
5 Blasius Industries v. Atlas Corp. | blasius
5 Schnell v. Chris-Craft Industries | schnell
5 Kahn v. M&F Worldwide | kahn v mfw | mfw
5 Omnicare v. NCS Healthcare | omnicare
5 Air Products v. Airgas | airgas
5 eBay Domestic Holdings v. Newmark | ebay v newmark | craigslist case
5 Goodwin v. Agassiz
5 SEC v. Texas Gulf Sulphur | texas gulf sulphur
5 Halliburton v. Erica P. John Fund | halliburton
5 Morrison v. National Australia Bank | morrison v national australia bank
5 Stoneridge Investment Partners v. Scientific-Atlanta | stoneridge
5 Lehman Brothers v. Schein
5 Brehm v. Eisner | brehm
5 Kahn v. Lynch Communication Systems | kahn v lynch
5 In re Boeing Derivative Litigation | boeing
`,
  },
  {
    id: 'ip-types',
    subject: 'Intellectual Property',
    prompt: 'Name a form of intellectual property protection',
    learn: 'The big four are patents (inventions, 20 years from filing), copyrights (original works of authorship, life of the author plus 70 years in the US), trademarks (source identifiers, renewable indefinitely while in use), and trade secrets (protected for as long as they are kept secret).',
    ignore: ['protection', 'right', 'rights'],
    answers: `
1 Patent | patents
1 Copyright | copyrights
1 Trademark | trademarks | tm
2 Trade secret | trade secrets
3 Trade dress
3 Design patent
3 Utility patent
3 Service mark
3 Right of publicity | publicity
4 Plant patent
4 Moral rights | droit moral | droit dauteur
4 Industrial design | registered design | design right
4 Geographical indication | gi | appellation of origin | protected designation of origin | pdo
4 Certification mark
4 Collective mark
4 Database right | sui generis database right | database
5 Mask work | semiconductor chip protection | mask works
5 Plant variety protection | plant breeders rights | plant variety
5 Utility model | petty patent | innovation patent
5 Supplementary protection certificate | spc
5 Neighbouring rights | related rights | neighboring rights
5 Vessel hull design | boat hull design
5 Domain name | domain names
5 Performers’ rights | performers rights
`,
  },
  {
    id: 'ip-patent-requirements',
    subject: 'Intellectual Property',
    prompt: 'Name a requirement for patentability or for a valid patent application',
    learn: 'An invention must be patentable subject matter (35 U.S.C. §101, limited by Alice and Mayo), useful, novel (§102), and non-obvious (§103). The application must satisfy §112: written description, enablement and definiteness. A best-mode disclosure is still required but can no longer invalidate a patent since the America Invents Act.',
    answers: `
1 Novelty | new | novel
1 Usefulness | utility | useful
1 Non-obviousness | nonobviousness | non obvious | inventive step | obviousness
2 Patentable subject matter | subject matter eligibility | eligible subject matter | 101 | section 101
3 Enablement | enabling disclosure
3 Written description
3 Definiteness | definite claims | indefiniteness
3 Industrial applicability | industrial application
4 Best mode
4 Claims | at least one claim
4 Inventorship | naming the inventors | human inventor | correct inventorship
4 Oath or declaration | inventors oath
4 Filing fee | fees
5 Drawings | patent drawings
5 Specification
5 Duty of candor | inequitable conduct
5 Unity of invention
5 Abstract
`,
  },
  {
    id: 'ip-famous-cases',
    subject: 'Intellectual Property',
    prompt: 'Name a famous intellectual property case',
    learn: 'Feist v. Rural (1991) held that copyright requires originality, not “sweat of the brow”, so phone-book listings aren’t protected. Sony v. Universal (1984), the Betamax case, protected devices capable of substantial non-infringing uses. Campbell v. Acuff-Rose (1994) put “transformative use” at the heart of fair use.',
    answers: `
1 Sony Corp. v. Universal City Studios | betamax case | sony v universal | betamax
1 Feist Publications v. Rural Telephone Service | feist
2 Campbell v. Acuff-Rose Music | campbell | pretty woman case | acuff rose
2 MGM Studios v. Grokster | grokster
2 Google LLC v. Oracle America | google v oracle | oracle | oracle v google
2 Andy Warhol Foundation v. Goldsmith | warhol v goldsmith | warhol | goldsmith | prince case
2 Alice Corp. v. CLS Bank | alice
3 Diamond v. Chakrabarty | chakrabarty
3 KSR International v. Teleflex | ksr
3 eBay Inc. v. MercExchange | ebay v mercexchange | mercexchange
3 Baker v. Selden
3 Eldred v. Ashcroft | eldred
3 Mayo Collaborative Services v. Prometheus | mayo | prometheus
3 Association for Molecular Pathology v. Myriad Genetics | myriad
3 Qualitex Co. v. Jacobson Products | qualitex | green gold dry cleaning pad case
3 Two Pesos v. Taco Cabana | two pesos | taco cabana
3 A&M Records v. Napster | napster
3 Authors Guild v. Google | google books case | authors guild
4 Wal-Mart Stores v. Samara Brothers | samara | wal mart v samara
4 Bilski v. Kappos | bilski
4 Graham v. John Deere Co. | graham v john deere | john deere
4 Lotus Development v. Borland | lotus v borland
4 Burrow-Giles Lithographic v. Sarony | burrow giles | sarony
4 Bleistein v. Donaldson Lithographing | bleistein
4 International News Service v. Associated Press | ins v ap | hot news case
4 Matal v. Tam | tam | the slants case
4 Iancu v. Brunetti | brunetti
4 Star Athletica v. Varsity Brands | star athletica
4 Jack Daniel’s Properties v. VIP Products | jack daniels | bad spaniels case
4 Harper & Row v. Nation Enterprises | harper and row | harper row
4 Markman v. Westview Instruments | markman
4 Festo Corp. v. Shoketsu | festo
4 Thaler v. Vidal | thaler | dabus case
4 Thaler v. Perlmutter
4 Kewanee Oil v. Bicron | kewanee
4 Pfaff v. Wells Electronics | pfaff
5 Perfect 10 v. Amazon | perfect 10
5 Kelly v. Arriba Soft | arriba soft
5 Abercrombie & Fitch v. Hunting World | abercrombie
5 Polaroid Corp. v. Polarad Electronics | polaroid | polaroid factors
5 Rogers v. Grimaldi | rogers test
5 Arnstein v. Porter | arnstein
5 Nichols v. Universal Pictures | nichols
5 Sheldon v. Metro-Goldwyn Pictures | sheldon
5 Fogerty v. Fantasy | fogerty
5 Petrella v. MGM | petrella
5 Inwood Laboratories v. Ives | inwood
5 TrafFix Devices v. Marketing Displays | traffix
5 Dastar v. Twentieth Century Fox | dastar
5 Moseley v. V Secret Catalogue | moseley
5 Tiffany v. eBay
5 Lexmark v. Static Control | lexmark
5 Atari Games v. Nintendo
5 Unicolors v. H&M | unicolors
5 Cox Communications v. Sony Music | cox v sony
5 Amgen v. Sanofi | amgen
5 Diamond v. Diehr | diehr
5 Gottschalk v. Benson | benson
5 Parker v. Flook | flook
`,
  },
  {
    id: 'ip-copyright-rights',
    subject: 'Intellectual Property',
    prompt: 'Name an exclusive right of a copyright owner, or a fair use factor',
    learn: '17 U.S.C. §106 grants rights to reproduce, prepare derivative works, distribute, perform publicly, display publicly, and (for sound recordings) perform by digital audio transmission. Fair use (§107) weighs four factors: purpose and character of the use, nature of the work, amount used, and effect on the market.',
    ignore: ['right', 'to', 'the', 'factor'],
    answers: `
1 Reproduction | reproduce | copy | copying | reproduce the work
1 Distribution | distribute | distribute copies
2 Public performance | perform publicly | perform | performance
2 Derivative works | prepare derivative works | derivative | adaptation | adaptations
2 Public display | display publicly | display
2 Purpose and character of the use | purpose and character | transformative use | transformative | commercial use | purpose
2 Effect on the market | market effect | market harm | effect on potential market | effect on the potential market
3 Amount and substantiality | amount used | amount and substantiality of the portion used | amount | substantiality
3 Nature of the copyrighted work | nature of the work | nature
4 Digital audio transmission | digital audio performance | performance by digital audio transmission
4 Right of attribution | attribution | paternity
4 Right of integrity | integrity
5 Importation | importation right | import
5 Rental right | rental | lending right | public lending
5 Communication to the public | making available | making available right
5 Resale royalty | droit de suite | artists resale right
5 Anti-circumvention | anti circumvention | dmca 1201
`,
  },
]
