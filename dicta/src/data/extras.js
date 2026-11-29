export default [
  {
    id: 'crim-white-collar',
    subject: 'Criminal Law',
    prompt: 'Name a white-collar crime',
    learn: 'Edwin Sutherland coined “white-collar crime” in 1939 for crime committed by people of respectability and high social status in the course of their work. Federal prosecutors rely heavily on the mail and wire fraud statutes (18 U.S.C. §§1341, 1343), which reach almost any scheme to defraud that uses the mail or interstate wires.',
    answers: `
1 Fraud
1 Embezzlement
1 Insider trading
1 Money laundering
2 Tax evasion | tax fraud
2 Bribery | bribes
2 Ponzi scheme | ponzi | pyramid scheme
2 Securities fraud
2 Wire fraud
2 Mail fraud
2 Identity theft
2 Forgery
3 Extortion | blackmail
3 Bank fraud
3 Health care fraud | healthcare fraud | medicare fraud | medicaid fraud
3 Insurance fraud
3 Kickbacks | kickback | anti kickback
3 Racketeering | rico
3 Price fixing | bid rigging | antitrust violations
3 Counterfeiting
3 Computer fraud | cybercrime | hacking
3 Accounting fraud | cooking the books | financial statement fraud
3 Obstruction of justice | obstruction
3 Perjury
3 Public corruption | corruption | official misconduct
4 Market manipulation | stock manipulation | pump and dump
4 Honest services fraud
4 Foreign bribery | fcpa violations | foreign corrupt practices act violation
4 Structuring | smurfing
4 Spoofing
4 Check kiting | kiting
4 Mortgage fraud
4 Bankruptcy fraud
4 False Claims Act violations | false claims | qui tam
4 Conspiracy to defraud the United States | conspiracy to defraud | klein conspiracy
4 Misappropriation of trade secrets | economic espionage | trade secret theft
4 Sanctions evasion | sanctions violations
4 Credit card fraud
4 Telemarketing fraud
4 Environmental crimes
5 Front running | front-running
5 Churning
5 Misprision of felony | misprision
5 Theft of honest services
5 Lapping
5 Breach of fiduciary duty
5 Commercial bribery
5 Fraudulent conveyance | fraudulent transfer
5 Cartel offence | cartel offense
5 Failure to prevent bribery | bribery act section 7
5 Making false statements | false statements | 18 usc 1001 | lying to federal agents
5 Program fraud | federal program bribery
`,
  },
  {
    id: 'tax-types',
    subject: 'Tax Law',
    prompt: 'Name a type of tax',
    learn: 'The federal government relies mostly on income and payroll taxes. States lean on sales and income taxes, and local governments on property taxes. The 16th Amendment (1913) allowed a federal income tax without apportionment among the states. The federal estate tax applies only to very large estates.',
    ignore: ['tax', 'taxes', 'duty'],
    answers: `
1 Income tax | income
1 Sales tax | sales
1 Property tax | property | real estate tax | rates
2 Payroll tax | payroll | social security tax | fica | medicare tax
2 Estate tax | estate | death tax
2 Capital gains tax | capital gains
2 Excise tax | excise | sin tax | sin taxes
2 Value added tax | vat | gst | goods and services tax
2 Tariff | tariffs | customs | customs duty | import duty
3 Gift tax | gift
3 Corporate tax | corporation tax | corporate income tax
3 Use tax | use
3 Inheritance tax :: Paid by heirs, unlike an estate tax
3 Self-employment tax | self employment
3 Alternative minimum tax | amt
3 Poll tax | head tax | capitation
3 Franchise tax | franchise
3 Stamp duty | stamp tax | stamp
3 Wealth tax | wealth
4 Generation-skipping transfer tax | gstt | generation skipping
4 Unemployment tax | futa | suta
4 Luxury tax | luxury
4 Carbon tax | carbon
4 Pigouvian tax | pigovian tax | pigouvian
4 Windfall profits tax | windfall tax | windfall
4 Transfer tax | real estate transfer tax | documentary transfer tax
4 Withholding tax | withholding
4 Digital services tax | dst
4 Severance tax | severance
4 Toll | tolls
4 Accumulated earnings tax | accumulated earnings
5 Personal holding company tax
5 Net investment income tax | niit | medicare surtax
5 Unrelated business income tax | ubit
5 Lodging tax | hotel tax | occupancy tax | bed tax
5 Excess profits tax
5 Financial transaction tax | tobin tax
5 Tonnage duty | tonnage
5 Window tax
5 Land value tax | georgist tax
5 Gross receipts tax | gross receipts
5 Ad valorem tax | ad valorem
5 Global minimum tax | pillar two
5 Exit tax | expatriation tax
5 Kiddie tax
5 Soda tax | sugar tax
5 Congestion charge | congestion pricing
5 Tithe :: A tenth — once enforced by law in England
`,
  },
  {
    id: 'property-landlord-tenant',
    subject: 'Property',
    prompt: 'Name a duty a landlord owes a residential tenant, or a tenant’s remedy',
    learn: 'Javins v. First National Realty (1970) launched the implied warranty of habitability. Every lease carries a covenant of quiet enjoyment. A tenant whose home becomes uninhabitable may claim constructive eviction, withhold rent, or (in many states) repair and deduct. Statutes also bar retaliatory eviction and regulate security deposits.',
    answers: `
1 Implied warranty of habitability | habitability | warranty of habitability | keep premises habitable
1 Repairs | make repairs | duty to repair | maintenance
2 Covenant of quiet enjoyment | quiet enjoyment
2 Return the security deposit | security deposit | return deposit | deposit
2 Constructive eviction
2 Rent withholding | withhold rent | rent strike | rent abatement
2 Deliver possession | deliver possession of the premises | actual possession
2 Comply with housing codes | building codes | housing code | code compliance
2 Give notice before entry | notice of entry | right to privacy | notice before entering
3 Repair and deduct | repair and deduct remedy
3 No retaliation | retaliatory eviction | anti retaliation
3 No discrimination | fair housing | fair housing act
3 Maintain common areas | common areas
3 Provide essential services | heat | hot water | utilities | essential services
3 Keep premises safe | safety | duty of care | premises liability
3 Follow eviction procedures | no self help eviction | no lockouts | lawful eviction | due process eviction
3 Mitigate damages | duty to mitigate
4 Disclose lead paint | lead paint disclosure | lead based paint
4 Smoke detectors | smoke alarms | carbon monoxide detectors
4 Reasonable accommodation | disability accommodation | service animals
4 Security against foreseeable crime | security | locks | adequate security
4 Rescission of the lease | terminate the lease | lease termination
4 Damages | sue for damages | money damages
4 Rent escrow | pay rent into court | escrow
4 Habitability defense | defense to eviction
4 Pest control | extermination | vermin
5 Disclose landlord identity | disclosure of owner | name of landlord
5 Mold remediation | mold
5 Interest on security deposits | deposit interest
5 Receipts for rent | rent receipts
5 Just cause eviction | good cause eviction
5 Rent control compliance | rent stabilization | rent regulation
5 Covenant to deliver legal possession | english rule | american rule
5 Right to counsel in eviction | right to counsel
`,
  },
  {
    id: 'con-clauses',
    subject: 'Constitutional Law',
    prompt: 'Name a clause of the U.S. Constitution',
    learn: 'Clauses get their names from what they do: the Supremacy Clause (Art. VI) makes federal law supreme, and the Full Faith and Credit Clause (Art. IV) makes states honor one another’s judgments. The Emoluments Clauses (Art. I and II) bar officials from taking gifts or payments. The Guarantee Clause (Art. IV) promises every state a republican form of government.',
    ignore: ['clause', 'clauses', 'the'],
    answers: `
1 Commerce Clause | commerce | interstate commerce
1 Due Process Clause | due process
1 Equal Protection Clause | equal protection
1 Supremacy Clause | supremacy
2 Necessary and Proper Clause | necessary and proper | elastic clause | elastic
2 Establishment Clause | establishment
2 Free Exercise Clause | free exercise
2 Full Faith and Credit Clause | full faith and credit
2 Takings Clause | takings | just compensation | eminent domain
2 Free Speech Clause | free speech | speech
3 Privileges and Immunities Clause | privileges and immunities
3 Privileges or Immunities Clause | privileges or immunities
3 Contracts Clause | contract clause | contracts | obligation of contracts
3 Emoluments Clause | emoluments | foreign emoluments | domestic emoluments
3 Ex Post Facto Clause | ex post facto
3 Bill of Attainder Clause | bill of attainder | attainder
3 Spending Clause | spending | general welfare | general welfare clause | taxing and spending
3 Citizenship Clause | citizenship | birthright citizenship
3 Confrontation Clause | confrontation
3 Self-Incrimination Clause | self incrimination
3 Double Jeopardy Clause | double jeopardy
3 Cruel and Unusual Punishments Clause | cruel and unusual
3 Take Care Clause | take care
3 Appointments Clause | appointments
3 Speech or Debate Clause | speech or debate
4 Guarantee Clause | guaranty clause | republican form of government
4 Presentment Clause | presentment
4 Suspension Clause | suspension | habeas corpus clause | habeas
4 Recess Appointments Clause | recess appointments
4 Vesting Clauses | vesting | executive vesting clause
4 Treaty Clause | treaty | treaties
4 Declare War Clause | declare war | war powers clause
4 Copyright Clause | patent clause | intellectual property clause | progress clause
4 Excessive Fines Clause | excessive fines
4 Establishment of religion | religion clauses
4 Treason Clause | treason
4 Religious Test Clause | no religious test | religious test
4 Oath or Affirmation Clause | oath clause | oaths
4 Extradition Clause | extradition | interstate rendition
4 Admissions Clause | new states clause | admission of new states
4 Property Clause | territory clause | territorial clause
4 Compact Clause | interstate compact | compacts
4 Origination Clause | origination | revenue bills
4 Militia Clauses | militia
5 Import-Export Clause | import export | imports and exports
5 Tonnage Clause | tonnage
5 Export Clause | export | no tax on exports
5 Titles of Nobility Clause | titles of nobility | nobility
5 Incompatibility Clause | incompatibility
5 Ineligibility Clause | ineligibility | sinecure clause
5 Fugitive Slave Clause | fugitive slave
5 Elections Clause | elections | times places and manner
5 Qualifications Clauses | qualifications | natural born citizen | natural born citizen clause
5 Exceptions Clause | exceptions | exceptions and regulations clause
5 Arising Under Clause | arising under
5 Good Behavior Clause | good behaviour | during good behaviour
5 Compensation Clause | judicial compensation
5 Port Preference Clause | port preference
5 Weights and Measures Clause | weights and measures
5 Bankruptcy Clause | bankruptcy
5 Naturalization Clause | naturalization
5 Postal Clause | post office clause | post roads
5 Capitation Clause | direct tax clause | direct taxes
5 Three-fifths Clause | three fifths compromise | three fifths | 3/5 clause
5 Insurrection Clause | disqualification clause | section 3 of the 14th amendment
`,
  },
  {
    id: 'lang-maxims-english',
    subject: 'Legal Language',
    prompt: 'Name a legal maxim or saying, in English',
    learn: 'Equity has its own maxims: “he who seeks equity must do equity”, “equity aids the vigilant, not those who slumber on their rights”, and “equity follows the law”. Blackstone wrote that “it is better that ten guilty persons escape than that one innocent suffer”. Gladstone is often credited with “justice delayed is justice denied”.',
    answers: `
1 Innocent until proven guilty | presumed innocent | presumption of innocence | innocent until proved guilty
1 Ignorance of the law is no excuse | ignorance of the law is not an excuse
1 Justice delayed is justice denied
2 Possession is nine-tenths of the law | possession is nine tenths of the law | possession is 9/10 of the law
2 Let the buyer beware | buyer beware | caveat emptor
2 No one is above the law | nobody is above the law
2 Justice must be seen to be done | justice must not only be done but be seen to be done
2 An Englishman’s home is his castle | a mans home is his castle | home is his castle
2 Better that ten guilty persons escape than that one innocent suffer | blackstones ratio | blackstones formulation | better that ten guilty go free
2 Beyond a reasonable doubt
3 He who comes into equity must come with clean hands | clean hands | unclean hands
3 Hard cases make bad law
3 Where there is a right, there is a remedy | no right without a remedy
3 No one should be a judge in their own cause | no man shall be a judge in his own cause | judge in his own cause
3 Hear the other side | audi alteram partem | hear both sides
3 The law does not concern itself with trifles | de minimis non curat lex | de minimis
3 Equity follows the law
3 He who seeks equity must do equity
3 Equity aids the vigilant, not those who sleep on their rights | equity aids the vigilant | sleep on their rights
3 First in time, first in right | first in time is first in right | first come first served
3 The king can do no wrong
3 Agreements must be kept | pacta sunt servanda
3 No punishment without law | nulla poena sine lege
4 No one can give what they do not have | nemo dat | nemo dat quod non habet | you cannot give what you do not have
4 Equality is equity
4 Equity regards as done that which ought to be done
4 Equity will not suffer a wrong without a remedy
4 Equity acts in personam | equity acts on the person
4 Where the equities are equal, the law prevails
4 Where the equities are equal, the first in time prevails
4 Equity delights in equality
4 Equity looks to intent rather than form | substance over form
4 Delay defeats equity
4 The law abhors a vacuum | nature abhors a vacuum
4 The law abhors a forfeiture | equity abhors a forfeiture
4 Let the master answer | respondeat superior
4 The thing speaks for itself | res ipsa loquitur
4 Let justice be done though the heavens fall | fiat justitia ruat caelum
4 No one may profit from their own wrong | no man may profit from his own wrong
4 Silence gives consent | qui tacet consentire videtur
4 He who acts through another acts himself | qui facit per alium facit per se
4 The safety of the people is the supreme law | salus populi suprema lex
5 The life of the law has not been logic; it has been experience | life of the law has been experience
5 Sunlight is the best disinfectant
5 Bad facts make bad law
5 The law is an ass
5 A verbal contract isn’t worth the paper it’s written on
5 Every dog gets one bite | one bite rule | dog gets one bite
5 The power to tax is the power to destroy | power to tax involves the power to destroy
5 Equal justice under law
5 Fruit of the poisonous tree
5 Shouting fire in a crowded theater | falsely shouting fire in a theatre | fire in a crowded theater
5 I know it when I see it
5 A government of laws, not of men | government of laws and not of men
5 The Constitution is not a suicide pact | not a suicide pact
5 Separate but equal
5 With all deliberate speed
5 Expressio unius est exclusio alterius | the expression of one excludes the other
5 Interest reipublicae ut sit finis litium | there should be an end to litigation | finality of litigation
5 Every man’s house is his castle :: Semayne’s Case (1604)
`,
  },
  {
    id: 'property-community-states',
    subject: 'Family Law',
    prompt: 'Name a U.S. state (or territory) that uses community property',
    learn: 'Nine states are community property states: Arizona, California, Idaho, Louisiana, Nevada, New Mexico, Texas, Washington and Wisconsin. Puerto Rico follows the same system. Alaska, Tennessee, South Dakota, Kentucky and Florida let couples opt in through a community property trust or agreement. The system descends from Spanish and French civil law.',
    ignore: ['state', 'of'],
    answers: `
1 California | ca | cal
1 Texas | tx
2 Arizona | az
2 Nevada | nv
2 Washington | wa | washington state
3 Louisiana | la
3 New Mexico | nm
3 Idaho | id
3 Wisconsin | wi
4 Puerto Rico | pr
5 Alaska | ak :: Opt-in
5 Tennessee | tn :: Opt-in, by community property trust
5 South Dakota | sd :: Opt-in, by community property trust
5 Kentucky | ky :: Opt-in, by community property trust (2020)
5 Florida | fl :: Opt-in, by community property trust (2021)
5 Guam
`,
  },
  {
    id: 'adr-methods',
    subject: 'Legal Practice',
    prompt: 'Name a method of alternative dispute resolution',
    learn: 'The main forms of ADR are negotiation (the parties deal directly), mediation (a neutral facilitates but cannot impose a result), and arbitration (a neutral decides, usually with binding effect under the Federal Arbitration Act). Hybrids include med-arb, “baseball” (final-offer) arbitration, and early neutral evaluation.',
    answers: `
1 Mediation
1 Arbitration | binding arbitration
1 Negotiation
2 Conciliation
2 Settlement conference | settlement negotiations | settlement
2 Collaborative law | collaborative divorce | collaborative practice
3 Med-arb | med arb | mediation arbitration
3 Early neutral evaluation | neutral evaluation | ene
3 Baseball arbitration | final offer arbitration | pendulum arbitration
3 Online dispute resolution | odr
3 Mini-trial | mini trial | minitrial
3 Summary jury trial
3 Ombudsman | ombuds | ombudsperson
3 Restorative justice | victim offender mediation
3 Facilitation | facilitated negotiation
4 Expert determination
4 Private judging | rent a judge | judicial reference
4 Dispute review board | dispute board | dispute adjudication board
4 Non-binding arbitration | advisory arbitration | court annexed arbitration
4 Fact-finding | neutral fact finding
4 Adjudication :: UK construction disputes
4 High-low arbitration | high low arbitration | bracketed arbitration
4 Peacemaking circles | peacemaking | sentencing circles
4 Partnering
4 Arb-med | arb med
5 Night baseball arbitration | night baseball
5 Investor-state dispute settlement | isds
5 Shuttle diplomacy | shuttle mediation
5 Interest-based bargaining | principled negotiation | getting to yes
5 Transformative mediation
5 Evaluative mediation
5 Facilitative mediation
5 Narrative mediation
5 Michigan mediation | case evaluation
5 Settlement week
5 Neutral expert | court appointed expert
`,
  },
  {
    id: 'crim-stages',
    subject: 'Criminal Procedure',
    prompt: 'Name a stage of a criminal case',
    learn: 'The usual path is investigation, arrest, booking, initial appearance and bail, charging (by indictment or information), arraignment, discovery and pretrial motions, plea bargaining, trial, sentencing, appeal, then post-conviction relief such as habeas corpus. Most cases, about 90 percent or more of federal convictions, end in a guilty plea.',
    answers: `
1 Arrest
1 Trial
1 Sentencing
1 Arraignment
2 Booking
2 Bail hearing | bail | bond hearing | detention hearing
2 Plea bargaining | plea bargain | plea deal | plea negotiations | plea
2 Investigation | police investigation
2 Appeal
2 Jury selection | voir dire | empanelling the jury
2 Verdict
2 Indictment | grand jury | grand jury indictment
3 Initial appearance | first appearance | presentment
3 Preliminary hearing | probable cause hearing | committal hearing
3 Discovery
3 Pretrial motions | motions | suppression hearing | motion to suppress
3 Opening statements | opening statement | openings
3 Closing arguments | closing argument | summation | closing
3 Jury deliberations | deliberation | deliberations
3 Charging decision | charging | filing charges | information
3 Probation | parole | supervised release
3 Habeas corpus | habeas petition | federal habeas
3 Post-conviction relief | postconviction relief | collateral review | pcr
3 Direct examination | cross examination | presentation of evidence | case in chief
4 Status conference | pretrial conference
4 Jury instructions | charge to the jury | charging the jury
4 Motion for acquittal | rule 29 | judgment of acquittal
4 Presentence investigation | presentence report | psr | psi
4 Allocution
4 Victim impact statements | victim impact statement
4 Expungement | record sealing | sealing
4 Clemency | pardon | commutation
4 Competency hearing | competency evaluation
4 Rebuttal | rebuttal case
4 Restitution hearing | restitution
5 Plea colloquy | change of plea hearing | rule 11 colloquy
5 Franks hearing
5 Daubert hearing
5 Kastigar hearing
5 Batson hearing
5 Probation violation hearing | revocation hearing | violation hearing
5 Writ of certiorari | certiorari | cert
5 Mistrial
5 Retrial | new trial
5 Diversion | pretrial diversion | deferred prosecution
5 Extradition | rendition
5 Execution :: In capital cases
`,
  },
]
