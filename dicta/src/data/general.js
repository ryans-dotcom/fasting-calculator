export default [
  {
    id: 'lang-latin-terms',
    subject: 'Legal Language',
    prompt: 'Name a Latin legal term or phrase',
    learn: 'Latin survives in law because the common law grew up alongside canon law and Roman law. Pro bono publico means “for the public good”. Stare decisis means “to stand by things decided”. Habeas corpus means “that you have the body”.',
    answers: `
1 Habeas corpus
1 Pro bono | pro bono publico
1 Mens rea
1 Stare decisis
2 Actus reus
2 Res judicata | res iudicata
2 Prima facie
2 Quid pro quo
2 Pro se | pro per | in propria persona
2 Amicus curiae | amicus | amicus brief
2 Subpoena
2 Affidavit
2 Bona fide | bona fides
2 Ex post facto
2 De facto
2 De jure
2 Voir dire
3 Certiorari | writ of certiorari | cert
3 Res ipsa loquitur | res ipsa
3 Caveat emptor
3 Ex parte
3 In camera
3 Per curiam
3 Sua sponte
3 Nolo contendere | no contest
3 Obiter dictum | obiter dicta | obiter | dicta | dictum
3 Ratio decidendi | ratio
3 Corpus delicti
3 Ultra vires
3 Mandamus | writ of mandamus
3 De novo
3 In loco parentis
3 Inter alia
3 Ad hoc
3 Pro rata
3 Per se
4 Respondeat superior
4 Quantum meruit
4 Lis pendens
4 Nunc pro tunc
4 In limine
4 Ipso facto
4 Malum in se | mala in se
4 Malum prohibitum | mala prohibita
4 Forum non conveniens
4 Ab initio
4 Sub judice | sub iudice
4 In rem
4 In personam
4 Ejusdem generis
4 Expressio unius est exclusio alterius | expressio unius
4 Noscitur a sociis
4 Ad litem | guardian ad litem
4 Pendente lite
4 Duces tecum | subpoena duces tecum
4 Quo warranto
4 Mutatis mutandis
4 Sui generis
4 Pari passu
4 Nemo judex in causa sua | nemo iudex in causa sua
4 Audi alteram partem
4 Ignorantia juris non excusat | ignorantia legis neminem excusat
5 Nulla poena sine lege | nullum crimen sine lege
5 Pacta sunt servanda
5 Volenti non fit injuria | volenti
5 Ex turpi causa non oritur actio | ex turpi causa
5 Rebus sic stantibus
5 Jus cogens
5 Restitutio in integrum
5 Damnum absque injuria
5 Novus actus interveniens
5 Animus testandi
5 Causa mortis | donatio mortis causa | gift causa mortis
5 Cestui que trust | cestui que
5 Contra proferentem
5 Lex loci delicti
5 Lex fori
5 Lex situs
5 Actio personalis moritur cum persona
5 Cuius est solum eius est usque ad coelum et ad inferos | ad coelum | cujus est solum
5 Fiat justitia ruat caelum
5 Salus populi suprema lex esto | salus populi
5 Qui facit per alium facit per se
5 Uberrimae fidei | utmost good faith
5 Ubi jus ibi remedium | ubi ius ibi remedium
5 Res inter alios acta
5 Functus officio
5 Locus standi
5 Scienter
5 Feme covert | coverture
5 Generalia specialibus non derogant
5 Lex posterior derogat priori | lex posterior
5 Lex specialis derogat legi generali | lex specialis
`,
  },
  {
    id: 'lang-canons',
    subject: 'Statutory Interpretation',
    prompt: 'Name a canon or approach to statutory interpretation',
    learn: 'Textualists start with plain meaning. Purposivists ask what problem the statute aimed to fix. English law’s three classic approaches are the literal rule, the golden rule and the mischief rule (Heydon’s Case, 1584). Substantive canons such as lenity and constitutional avoidance load the dice in close cases.',
    ignore: ['canon', 'rule', 'approach', 'presumption', 'against', 'doctrine', 'interpretation'],
    answers: `
1 Plain meaning | plain meaning rule | ordinary meaning | literal meaning
1 Textualism | textualist
2 Purposivism | purposive approach | purpose | purposive
2 Legislative history | legislative intent | intentionalism
2 Rule of lenity | lenity
2 Literal rule | literalism | literal
2 Originalism | original public meaning | original meaning
3 Golden rule
3 Mischief rule | heydons case | mischief
3 Constitutional avoidance | avoidance canon | avoidance
3 Ejusdem generis
3 Expressio unius est exclusio alterius | expressio unius | negative implication
3 Noscitur a sociis | associated words canon
3 Absurdity doctrine | absurdity | absurd results
3 Whole act rule | whole text | whole act | read as a whole
3 Rule against surplusage | surplusage | anti surplusage
4 Specific over general | generalia specialibus non derogant | lex specialis | general specific canon
4 Later in time | lex posterior | later statute prevails | last in time
4 In pari materia
4 Rule of the last antecedent | last antecedent
4 Major questions doctrine | major questions
4 Clear statement rule | clear statement
4 Presumption against extraterritoriality | extraterritoriality
4 Presumption against retroactivity | retroactivity | non retroactivity
4 Presumption against implied repeal | implied repeal | repeals by implication
4 Chevron deference | chevron
4 Skidmore deference | skidmore
4 Dynamic interpretation | dynamic statutory interpretation
5 Series qualifier canon | series qualifier
5 Consistent usage | presumption of consistent usage | identical words
5 Meaningful variation
5 Reddendo singula singulis
5 Federalism canon | presumption against preemption
5 Remedial statutes liberally construed | remedial canon
5 Statutes in derogation of the common law | derogation canon
5 Charming Betsy canon | charming betsy
5 Indian canon | indian canons | indian law canon
5 Scrivener’s error | scriveners error
5 Title and headings | headings | title of the act
5 Ut res magis valeat quam pereat | presumption of validity
5 Casus omissus | omitted case canon
5 Contra proferentem
5 Pepper v. Hart :: English courts may consult Hansard
5 Auer deference | auer | seminole rock deference | seminole rock
5 Nondelegation | nondelegation doctrine
`,
  },
  {
    id: 'courts-federal-system',
    subject: 'Courts & Judges',
    prompt: 'Name a court in the U.S. federal judicial system',
    learn: 'Article III courts are the Supreme Court, 13 courts of appeals, 94 district courts and the Court of International Trade. Their judges serve “during good Behaviour”. Article I courts, such as the Tax Court, the Court of Federal Claims, the Court of Appeals for the Armed Forces and the Court of Appeals for Veterans Claims, have judges with fixed terms.',
    ignore: ['court', 'courts', 'us', 'united states', 'for', 'the', 'of'],
    answers: `
1 Supreme Court | scotus | us supreme court
1 Courts of Appeals | court of appeals | circuit courts | circuit court | federal appeals court | appellate court
1 District Courts | district court | federal district court | trial court
2 Bankruptcy Court | bankruptcy courts | bankruptcy
2 Tax Court | tax
3 Court of Appeals for the Federal Circuit | federal circuit | cafc
3 Court of Federal Claims | federal claims | claims court
3 Court of International Trade | international trade | cit
3 Foreign Intelligence Surveillance Court | fisa court | fisc | fisa
3 Court of Appeals for the Armed Forces | armed forces | caaf | court of military appeals
4 Court of Appeals for Veterans Claims | veterans claims | cavc | veterans court
4 Magistrate judges | magistrate court | magistrate
4 Bankruptcy Appellate Panel | bap | bankruptcy appellate panels
4 Courts-martial | court martial | military courts
4 Foreign Intelligence Surveillance Court of Review | fiscr | fisa court of review
4 Judicial Panel on Multidistrict Litigation | jpml | mdl panel | multidistrict litigation panel
4 Territorial courts | district court of guam | district court of the virgin islands | district court for the northern mariana islands
5 Alien Terrorist Removal Court | alien terrorist removal
5 Military Commissions | military commission | guantanamo military commission
5 Court of Military Commission Review | military commission review
5 Army Court of Criminal Appeals | navy marine corps court of criminal appeals | air force court of criminal appeals | coast guard court of criminal appeals | courts of criminal appeals
5 Special Court under the Regional Rail Reorganization Act | special railroad court
5 Temporary Emergency Court of Appeals
5 Court of Customs and Patent Appeals | ccpa
5 Commerce Court
`,
  },
  {
    id: 'courts-circuits',
    subject: 'Courts & Judges',
    prompt: 'Name a U.S. Court of Appeals (by circuit)',
    learn: 'There are 13 federal courts of appeals: the First through Eleventh numbered circuits, the D.C. Circuit, and the Federal Circuit. The Ninth Circuit is the largest, covering nine western states plus Guam and the Northern Mariana Islands. The Eleventh was carved out of the Fifth in 1981.',
    ignore: ['circuit', 'court', 'of', 'appeals', 'for', 'the', 'us', 'united states', 'ca'],
    answers: `
1 Ninth Circuit | 9 | ninth
1 Second Circuit | 2 | second
1 D.C. Circuit | dc | district of columbia | dc cir
2 Fifth Circuit | 5 | fifth
2 Federal Circuit | federal | fed cir | cafc
3 First Circuit | 1 | first
3 Fourth Circuit | 4 | fourth
3 Seventh Circuit | 7 | seventh
3 Eleventh Circuit | 11 | eleventh
3 Third Circuit | 3 | third
4 Sixth Circuit | 6 | sixth
4 Eighth Circuit | 8 | eighth
5 Tenth Circuit | 10 | tenth
`,
  },
  {
    id: 'statutes-federal',
    subject: 'Statutes',
    prompt: 'Name a famous U.S. federal statute',
    learn: 'Federal statutes are usually known by short title (the Civil Rights Act of 1964), by popular name (Obamacare), or by section (Section 1983, Section 230). The U.S. Code arranges them by subject into 54 titles.',
    ignore: ['act', 'of', 'us', 'federal', 'the', 'law'],
    answers: `
1 Civil Rights Act of 1964 | civil rights act | title vii | civil rights act 1964
1 Americans with Disabilities Act | ada
1 Affordable Care Act | obamacare | aca | patient protection and affordable care act
2 Voting Rights Act of 1965 | voting rights act | vra
2 Sherman Antitrust Act | sherman act | sherman
2 USA PATRIOT Act | patriot act | patriot
2 Sarbanes-Oxley Act | sarbanes oxley | sox | sarbox
2 Dodd-Frank Act | dodd frank | dodd frank wall street reform and consumer protection act
2 Freedom of Information Act | foia
2 HIPAA | health insurance portability and accountability act
2 Title IX | title ix of the education amendments | title 9
2 Clean Air Act
2 Clean Water Act
2 Endangered Species Act | esa
2 RICO | racketeer influenced and corrupt organizations act
3 Securities Act of 1933 | securities act | 33 act
3 Securities Exchange Act of 1934 | exchange act | 34 act | securities exchange act
3 Clayton Act | clayton
3 Digital Millennium Copyright Act | dmca
3 Family and Medical Leave Act | fmla
3 Fair Labor Standards Act | flsa
3 National Labor Relations Act | nlra | wagner act
3 ERISA | employee retirement income security act
3 National Environmental Policy Act | nepa
3 Fair Housing Act | fha
3 Section 230 | 230 | communications decency act | cda | section 230 of the communications decency act
3 Section 1983 | 42 usc 1983 | civil rights act of 1871 | ku klux klan act | 1983
3 Administrative Procedure Act | apa
3 Controlled Substances Act | csa
3 Age Discrimination in Employment Act | adea
3 Social Security Act
3 Judiciary Act of 1789 | judiciary act
4 Lanham Act | lanham
4 Copyright Act of 1976 | copyright act
4 Patent Act | patent act of 1952 | america invents act | aia
4 CERCLA | superfund | comprehensive environmental response compensation and liability act
4 RCRA | resource conservation and recovery act
4 Federal Tort Claims Act | ftca
4 Foreign Corrupt Practices Act | fcpa
4 Federal Arbitration Act | faa
4 Fair Credit Reporting Act | fcra
4 Fair Debt Collection Practices Act | fdcpa
4 Truth in Lending Act | tila
4 Computer Fraud and Abuse Act | cfaa
4 Children’s Online Privacy Protection Act | coppa
4 Electronic Communications Privacy Act | ecpa | wiretap act
4 Taft-Hartley Act | taft hartley | labor management relations act
4 Glass-Steagall Act | glass steagall | banking act of 1933
4 Gramm-Leach-Bliley Act | gramm leach bliley | glba
4 Religious Freedom Restoration Act | rfra
4 Defense of Marriage Act | doma
4 Respect for Marriage Act
4 War Powers Resolution | war powers act
4 Posse Comitatus Act | posse comitatus
4 Insurrection Act | insurrection
4 Hatch Act | hatch
4 Mann Act | white slave traffic act
4 Volstead Act | national prohibition act | volstead
4 Fugitive Slave Act | fugitive slave law
4 Alien and Sedition Acts | sedition act | alien enemies act
4 Espionage Act | espionage
4 Bankruptcy Code | bankruptcy reform act of 1978 | bankruptcy act
4 Inflation Reduction Act | ira
4 CHIPS and Science Act | chips act
5 Alien Tort Statute | alien tort claims act | ats | atca
5 Tucker Act | tucker
5 Hobbs Act | hobbs
5 Robinson-Patman Act | robinson patman
5 Class Action Fairness Act | cafa
5 Prison Litigation Reform Act | plra
5 Antiterrorism and Effective Death Penalty Act | aedpa
5 Private Securities Litigation Reform Act | pslra
5 Bank Secrecy Act | bsa
5 Stored Communications Act | sca
5 Federal Trade Commission Act | ftc act
5 Investment Company Act of 1940 | investment company act | 40 act
5 Investment Advisers Act of 1940 | investment advisers act | advisers act
5 Hart-Scott-Rodino Act | hart scott rodino | hsr
5 Norris-LaGuardia Act | norris laguardia
5 Davis-Bacon Act | davis bacon
5 Jones Act | merchant marine act of 1920
5 Anti-Injunction Act | anti injunction
5 All Writs Act | all writs
5 Rules Enabling Act | rules enabling
5 Federal Rules of Evidence | fre
5 Equal Pay Act | equal pay
5 Pregnancy Discrimination Act | pda
5 Genetic Information Nondiscrimination Act | gina
5 Uniformed Services Employment and Reemployment Rights Act | userra
5 Occupational Safety and Health Act | osh act | osha
5 Rehabilitation Act of 1973 | rehabilitation act | section 504
5 Individuals with Disabilities Education Act | idea
5 Indian Civil Rights Act | icra
5 Indian Child Welfare Act | icwa
5 Foreign Sovereign Immunities Act | fsia
5 Foreign Intelligence Surveillance Act | fisa
5 Torture Victim Protection Act | tvpa
5 Telephone Consumer Protection Act | tcpa
5 CAN-SPAM Act | can spam
5 Lacey Act | lacey
5 Antiquities Act | antiquities
5 Paperwork Reduction Act
5 Congressional Review Act | cra
5 Impoundment Control Act | impoundment control
5 Presidential Records Act
5 Ethics in Government Act
5 Speedy Trial Act
5 Bail Reform Act
5 Sentencing Reform Act | sentencing reform act of 1984
5 First Step Act | first step
5 Violence Against Women Act | vawa
`,
  },
  {
    id: 'history-famous-trials',
    subject: 'Legal History',
    prompt: 'Name a famous trial in history',
    learn: 'Trials become famous when they test a society’s values. The Scopes “Monkey” Trial (1925) put evolution on trial. The Nuremberg trials (1945–46) established individual responsibility for international crimes. The O.J. Simpson trial (1995) was one of the most-watched television events of its decade.',
    answers: `
1 O.J. Simpson | oj simpson | people v simpson | oj | simpson trial
1 Nuremberg trials | nuremberg | nuremberg trial | international military tribunal
1 Salem witch trials | salem | salem witch trial
1 Scopes Monkey Trial | scopes | scopes trial | monkey trial | state v scopes
2 Socrates | trial of socrates
2 Jesus | trial of jesus | trial of jesus christ
2 Joan of Arc | trial of joan of arc
2 Johnny Depp v. Amber Heard | depp v heard | depp heard | johnny depp
2 Derek Chauvin | trial of derek chauvin | chauvin | state v chauvin
2 Clinton impeachment trial | clinton impeachment | impeachment of bill clinton
2 Trump impeachment trials | trump impeachment | impeachment of donald trump
2 Trump hush money trial | people v trump | trump trial | trump criminal trial
3 Sacco and Vanzetti | sacco | vanzetti
3 Rosenbergs | rosenberg trial | julius and ethel rosenberg | ethel rosenberg
3 Galileo | trial of galileo
3 Lindbergh kidnapping trial | lindbergh | hauptmann | bruno hauptmann | state v hauptmann
3 Leopold and Loeb | leopold | loeb
3 Chicago Seven | chicago 7 | chicago eight | chicago 8
3 Eichmann | adolf eichmann | eichmann trial
3 Scottsboro Boys | scottsboro
3 Charles Manson | manson | manson family trial
3 Ted Bundy | bundy
3 Menendez brothers | menendez
3 Casey Anthony | anthony
3 George Zimmerman | zimmerman | trayvon martin
3 Andrew Johnson impeachment | impeachment of andrew johnson | andrew johnson
3 Rodney King | rodney king officers | lapd officers trial
3 Elizabeth Holmes | theranos | holmes
3 Sam Bankman-Fried | sbf | bankman fried | ftx
3 Bernie Madoff | madoff
3 Kyle Rittenhouse | rittenhouse
3 Harvey Weinstein | weinstein
3 Ghislaine Maxwell | maxwell
3 Michael Jackson | people v jackson | conrad murray
3 Saddam Hussein | trial of saddam hussein | saddam
3 Nelson Mandela | rivonia trial | rivonia | mandela
4 Oscar Wilde | trial of oscar wilde | wilde
4 Dreyfus affair | dreyfus | alfred dreyfus
4 Charles I | trial of charles i | king charles i
4 Lizzie Borden | borden
4 Boston Massacre trial | boston massacre | trial of the british soldiers
4 John Peter Zenger | zenger | zenger trial
4 Thomas More | trial of thomas more | sir thomas more
4 Aaron Burr | burr | burr conspiracy | treason trial of aaron burr
4 John Brown | trial of john brown
4 Al Capone | capone
4 John Gotti | gotti
4 Timothy McVeigh | mcveigh | oklahoma city bombing trial
4 Dzhokhar Tsarnaev | tsarnaev | boston marathon bombing trial
4 Martha Stewart | stewart
4 Enron | ken lay | jeffrey skilling | skilling
4 Bill Cosby | cosby
4 Amanda Knox | knox
4 Tokyo trials | tokyo trial | international military tribunal for the far east
4 Alger Hiss | hiss
4 Sam Sheppard | sheppard | dr sam sheppard
4 Gary Ridgway | ridgway | green river killer
4 Jeffrey Dahmer | dahmer
4 Unabomber | ted kaczynski | kaczynski
4 Phil Spector | spector
4 Scott Peterson | peterson
4 Jack Ruby | ruby
4 Andrea Yates | yates
4 Oscar Pistorius | pistorius
4 Slobodan Milošević | milosevic
5 Mary, Queen of Scots | mary queen of scots
5 Anne Boleyn | boleyn
5 Guy Fawkes | gunpowder plot | fawkes
5 Warren Hastings | impeachment of warren hastings | hastings
5 Thomas Paine | paine
5 Captain Kidd | william kidd | kidd
5 Amistad | the amistad | united states v the amistad
5 Haymarket | haymarket affair | haymarket trial
5 McMartin preschool trial | mcmartin
5 Fatty Arbuckle | roscoe arbuckle | arbuckle
5 Harry Thaw | thaw | stanford white murder
5 Lady Chatterley trial | lady chatterley | r v penguin books
5 Ruth Ellis | ellis
5 Dr. Crippen | crippen
5 Chicago Black Sox | black sox | black sox scandal
5 Ossian Sweet | sweet trials | sweet
5 Leo Frank | frank
5 Emmett Till murder trial | emmett till | till | milam and bryant
5 Medgar Evers | byron de la beckwith | de la beckwith
5 Patty Hearst | hearst
5 Angela Davis | davis
5 Bobby Seale | seale
5 Huey Newton | newton
5 Jean Harris | harris
5 Claus von Bülow | von bulow
5 Dan White | twinkie defense | white
5 Bernhard Goetz | goetz | subway vigilante
5 Pentagon Papers | daniel ellsberg | ellsberg
5 Chelsea Manning | manning
`,
  },
  {
    id: 'courtroom-roles',
    subject: 'Courts & Judges',
    prompt: 'Name a person or role you might find in a courtroom',
    learn: 'Beyond the judge, jury and lawyers, a courtroom relies on the bailiff (security and order), the court reporter (the verbatim record), the clerk (filings, exhibits and the oath), and interpreters. A guardian ad litem may represent a child’s best interests. A special master may handle complex discovery or damages.',
    answers: `
1 Judge | justice | magistrate
1 Jury | juror | jurors
1 Defendant | accused
1 Prosecutor | district attorney | da | crown prosecutor | state attorney
1 Defense attorney | defence lawyer | defense lawyer | defense counsel
2 Witness | witnesses
2 Plaintiff | claimant | petitioner
2 Bailiff | court officer
2 Court reporter | stenographer | court stenographer
2 Clerk | court clerk | clerk of court | courtroom deputy
3 Expert witness | expert
3 Public defender
3 Interpreter | court interpreter | translator
3 Jury foreperson | foreperson | foreman | jury foreman
3 Law clerk | judicial clerk | clerk to the judge | judges associate
3 Spectators | gallery | public | members of the public
3 Respondent | appellee
3 Appellant
3 Court security officer | us marshal | marshal | sheriff | deputy sheriff
4 Guardian ad litem | gal
4 Alternate juror | alternate
4 Victim advocate | victim witness advocate
4 Court sketch artist | sketch artist | courtroom artist
4 Paralegal | legal assistant
4 Amicus curiae | amicus
4 Special master
4 Barrister | solicitor | advocate | kc | queens counsel | kings counsel
4 Jury consultant
4 Court-appointed special advocate | casa
4 Probation officer
4 Intervenor | intervener
5 Tipstaff
5 Usher | court usher
5 Crier | court crier
5 Associate :: A judge’s assistant in Australia and the UK
5 Assessor | lay assessor
5 Clerk of the Crown | crown clerk
5 Referee | hearing officer
5 Commissioner | court commissioner
5 Next friend | litigation friend
5 Pro se litigant | litigant in person | self represented litigant
5 Mackenzie friend | mckenzie friend
5 Third-party defendant | third party defendant
`,
  },
  {
    id: 'doctrines-named',
    subject: 'Legal Language',
    prompt: 'Name a legal rule, test, or doctrine named after a case or person',
    learn: 'Many doctrines carry the name of the case that announced them: Miranda warnings, Chevron deference, Brady material, the Daubert standard, Batson challenges. The “Hand formula” comes from Judge Learned Hand in Carroll Towing. M’Naghten’s rule on insanity comes from an 1843 English case.',
    answers: `
1 Miranda warnings | miranda | miranda rights
1 Chevron deference | chevron
2 Brady material | brady | brady rule | brady violation
2 Daubert standard | daubert | daubert test
2 Erie doctrine | erie
2 M’Naghten rule | mnaghten | mcnaughton | mcnaghten | mcnaughten
2 Lemon test | lemon
2 Batson challenge | batson
2 Terry stop | terry
3 Frye standard | frye | frye test
3 Hand formula | learned hand formula | b pl | carroll towing formula
3 Strickland test | strickland
3 Miller test | miller obscenity test
3 Brandenburg test | brandenburg | imminent lawless action
3 Allen charge | dynamite charge | allen instruction
3 Alford plea | alford
3 Gideon right | gideon
3 Mathews test | mathews v eldridge | mathews balancing
3 Penn Central test | penn central
3 Bivens action | bivens
3 Monell liability | monell claim | monell
3 Palsgraf rule | palsgraf
3 Hadley rule | rule in hadley v baxendale | hadley v baxendale
3 Twombly-Iqbal plausibility | twiqbal | twombly | iqbal | plausibility standard
3 Pinkerton liability | pinkerton
3 Revlon duties | revlon
3 Caremark claim | caremark
3 Howey test | howey
4 Younger abstention | younger
4 Pullman abstention | pullman
4 Rooker-Feldman doctrine | rooker feldman
4 Noerr-Pennington doctrine | noerr pennington
4 Parker immunity | parker doctrine | state action immunity
4 Feres doctrine | feres
4 Dillon’s rule | dillons rule
4 Garrity warning | garrity | garrity rights
4 Kastigar hearing | kastigar
4 Franks hearing | franks
4 Pickering balancing | pickering | pickering test
4 Pike balancing | pike | pike test
4 Zippo test | zippo sliding scale
4 Unocal test | unocal
4 Wharton’s Rule | whartons rule
4 Rule in Shelley’s Case | shelleys case
4 Wednesbury unreasonableness | wednesbury
4 Bolam test | bolam
4 Caparo test | caparo
4 Gillick competence | gillick | fraser guidelines
4 Mareva injunction | mareva
4 Anton Piller order | anton piller
4 Jencks Act material | jencks | jencks material
4 Giglio material | giglio
4 Skidmore deference | skidmore
4 Auer deference | auer
4 Lochner era | lochnerism | lochner
4 Sullivan actual malice | actual malice | new york times actual malice
4 Wild’s Case | rule in wilds case
4 Dumpor’s Case | rule in dumpors case
4 Hickman work product | hickman
5 Rule in Saunders v. Vautier | saunders v vautier
5 Burford abstention | burford
5 Colorado River abstention | colorado river
5 Thibodaux abstention | thibodaux
5 Klaxon rule | klaxon
5 Erie guess | erie prediction
5 Kelo takings | kelo
5 Pinter v. Dahl | pinter
5 Tarasoff duty | tarasoff | duty to warn
5 Gertz standard | gertz
5 Aronson test | aronson
5 Rales test | rales
5 Zuckerberg test | zuckerberg
5 Blasius standard | blasius
5 Corwin cleansing | corwin
5 MFW framework | mfw
5 Zapata review | zapata
5 Lucas per se taking | lucas
5 Nollan-Dolan test | nollan dolan | essential nexus and rough proportionality
5 Loretto per se taking | loretto
5 Bruen test | bruen | text history and tradition
5 Kennedy v. Bremerton | history and tradition test
5 Raffles v. Wichelhaus latent ambiguity | peerless rule
5 Rule of Foss v. Harbottle | foss v harbottle
5 Pepper v. Hart | pepper v hart rule
5 Hedley Byrne liability | hedley byrne
5 Rylands liability | rylands | rylands v fletcher
5 Donoghue neighbour principle | neighbour principle | neighbor principle
5 Brady-Giglio | brady giglio
5 Marsy’s Law | marsys law
5 Megan’s Law | megans law
5 Jessica’s Law | jessicas law
5 Kendra’s Law | kendras law
`,
  },
  {
    id: 'intl-courts',
    subject: 'International Law',
    prompt: 'Name an international court or tribunal',
    learn: 'The International Court of Justice (The Hague, 1945) decides disputes between states. The International Criminal Court (2002) prosecutes individuals for genocide, crimes against humanity, war crimes and aggression. Regional human rights courts sit in Strasbourg (Europe), San José (the Americas) and Arusha (Africa).',
    ignore: ['international', 'court', 'of', 'for', 'the', 'on'],
    answers: `
1 International Court of Justice | icj | world court
1 International Criminal Court | icc
2 European Court of Human Rights | echr | ecthr | strasbourg court
2 Court of Justice of the European Union | cjeu | ecj | european court of justice
2 Nuremberg tribunal | international military tribunal | nuremberg
3 International Criminal Tribunal for the former Yugoslavia | icty | yugoslavia tribunal
3 International Criminal Tribunal for Rwanda | ictr | rwanda tribunal
3 Permanent Court of Arbitration | pca
3 International Tribunal for the Law of the Sea | itlos | law of the sea tribunal
3 WTO Appellate Body | wto | appellate body | wto dispute settlement body | dispute settlement body
3 Inter-American Court of Human Rights | inter american court
3 Permanent Court of International Justice | pcij
4 African Court on Human and Peoples’ Rights | african court | african court of human rights
4 Tokyo tribunal | international military tribunal for the far east | imtfe | tokyo trials
4 Special Court for Sierra Leone | sierra leone court | scsl
4 Extraordinary Chambers in the Courts of Cambodia | eccc | khmer rouge tribunal | cambodia tribunal
4 Special Tribunal for Lebanon | stl | lebanon tribunal
4 ICSID | international centre for settlement of investment disputes
4 Iran–United States Claims Tribunal | iran us claims tribunal
4 European Court of Justice General Court | general court | court of first instance
4 Caribbean Court of Justice | ccj
4 EFTA Court | efta | european free trade association court
4 International Residual Mechanism for Criminal Tribunals | irmct | residual mechanism | mict
5 East African Court of Justice | eacj
5 ECOWAS Community Court of Justice | ecowas court
5 Andean Tribunal of Justice | andean court
5 Benelux Court of Justice | benelux
5 Central American Court of Justice | central american court
5 Kosovo Specialist Chambers | kosovo
5 Special Panels for Serious Crimes in East Timor | east timor panels
5 International Labour Organization Administrative Tribunal | iloat
5 UN Dispute Tribunal | undt | un appeals tribunal
5 Court of Arbitration for Sport | cas
5 SADC Tribunal | sadc
5 Mercosur Permanent Review Tribunal | mercosur
5 Unified Patent Court | upc
`,
  },
  {
    id: 'intl-sources',
    subject: 'International Law',
    prompt: 'Name a source of international law, or a key international legal instrument',
    learn: 'Article 38(1) of the ICJ Statute lists treaties, customary international law, general principles of law and, as subsidiary means, judicial decisions and the teachings of eminent publicists. Foundational instruments include the UN Charter (1945), the Universal Declaration of Human Rights (1948), the Geneva Conventions (1949) and the Vienna Convention on the Law of Treaties (1969).',
    answers: `
1 Treaties | treaty | conventions | international conventions | international agreements
1 Customary international law | custom | customary law | state practice | opinio juris
1 UN Charter | charter of the united nations | united nations charter
1 Geneva Conventions | geneva convention
2 General principles of law | general principles
2 Universal Declaration of Human Rights | udhr
2 Judicial decisions | case law | court decisions | judgments
2 Vienna Convention on the Law of Treaties | vclt | vienna convention
2 Rome Statute | rome statute of the international criminal court
3 Teachings of publicists | writings of scholars | scholarly writings | teachings of the most highly qualified publicists | academic writing
3 Jus cogens | peremptory norms | peremptory norm
3 Security Council resolutions | unsc resolutions | un security council resolutions
3 International Covenant on Civil and Political Rights | iccpr
3 Genocide Convention | convention on the prevention and punishment of the crime of genocide
3 European Convention on Human Rights | echr
3 UN Convention on the Law of the Sea | unclos | law of the sea convention
4 International Covenant on Economic, Social and Cultural Rights | icescr
4 Convention against Torture | cat | torture convention
4 Hague Conventions | hague convention | hague regulations
4 Refugee Convention | 1951 refugee convention | convention relating to the status of refugees
4 Vienna Convention on Diplomatic Relations | vcdr
4 Convention on the Rights of the Child | crc | uncrc
4 Paris Agreement | paris climate agreement
4 Soft law | general assembly resolutions | declarations
4 Equity | ex aequo et bono
4 Statute of the International Court of Justice | icj statute | article 38
4 Treaty of Westphalia | peace of westphalia | westphalia
4 Kellogg-Briand Pact | kellogg briand | pact of paris
4 Nuremberg Principles | nuremberg principles
5 CEDAW | convention on the elimination of all forms of discrimination against women
5 CERD | convention on the elimination of racial discrimination
5 Vienna Convention on Consular Relations | vccr
5 Montevideo Convention | montevideo
5 Additional Protocols | additional protocols to the geneva conventions | protocol i | protocol ii
5 Chicago Convention | convention on international civil aviation
5 Outer Space Treaty | outer space
5 Antarctic Treaty | antarctic
5 Treaty on the Non-Proliferation of Nuclear Weapons | npt | non proliferation treaty
5 Articles on State Responsibility | arsiwa | draft articles on state responsibility
5 Unilateral declarations | unilateral acts
5 Erga omnes obligations | erga omnes
5 CISG | united nations convention on contracts for the international sale of goods | vienna sales convention
5 New York Convention | convention on the recognition and enforcement of foreign arbitral awards
5 Treaty of Versailles | versailles
5 Covenant of the League of Nations | league of nations covenant
`,
  },
  {
    id: 'ethics-model-rules',
    subject: 'Professional Responsibility',
    prompt: 'Name a duty a lawyer owes under the ABA Model Rules of Professional Conduct',
    learn: 'The core client duties are competence (Rule 1.1), diligence (1.3), communication (1.4), confidentiality (1.6) and loyalty, expressed through the conflict rules (1.7–1.10). Duties to the system include candor to the tribunal (3.3), fairness to the opposing party (3.4), and reporting serious misconduct by other lawyers (8.3).',
    ignore: ['duty', 'of', 'to'],
    answers: `
1 Confidentiality | client confidentiality | keep client secrets | confidences
1 Competence | competent representation
1 Loyalty | avoid conflicts of interest | conflicts of interest | conflict of interest | conflicts
2 Diligence | reasonable diligence | promptness
2 Communication | communicate with client | keep the client informed
2 Candor toward the tribunal | candor | candour | candor to the court | honesty to the court
3 Reasonable fees | fees | no unreasonable fees | fee agreements
3 Safekeeping client property | safekeeping property | trust accounts | iolta | client trust account | no commingling | commingling
3 Fairness to opposing party | fairness to opposing counsel | fairness to opposing party and counsel
3 Truthfulness in statements to others | truthfulness | honesty | no false statements
3 Report professional misconduct | reporting misconduct | report misconduct | duty to report
3 Pro bono service | pro bono
3 Zealous advocacy | zeal | zealous representation
4 Meritorious claims | no frivolous claims | avoid frivolous claims | meritorious claims and contentions
4 Supervision | supervise subordinates | supervise nonlawyers | supervisory duties
4 Independence | professional independence | independent professional judgment
4 Declining or terminating representation | withdrawal | withdraw | terminating representation
4 No contact with represented persons | no contact rule | anti contact rule | contact with represented parties
4 Duty to former clients | former client conflicts | duties to former clients
4 Duties to prospective clients | prospective clients
4 Scope of representation | allocation of authority | respect client decisions
4 Expediting litigation | expedite litigation
4 No ex parte contact | impartiality and decorum of the tribunal | ex parte communications
4 Trial publicity | limits on trial publicity | extrajudicial statements
5 Special responsibilities of a prosecutor | prosecutors duties | disclose exculpatory evidence
5 Avoid unauthorized practice of law | unauthorized practice | upl
5 Advertising rules | truthful advertising | no misleading advertising
5 No solicitation | solicitation | ambulance chasing
5 Organization as client | entity client | up the ladder reporting
5 Client with diminished capacity | diminished capacity
5 Lawyer as witness | advocate witness rule
5 Candor in bar admission | bar admission and disciplinary matters
5 Duty to the profession | maintain integrity of the profession
5 Technological competence | tech competence | cybersecurity
5 No sexual relations with clients | sexual relations with clients
5 Advisor | candid advice | render candid advice
5 Business transactions with clients | doing business with clients
5 Imputation of conflicts | imputed conflicts | screening
`,
  },
  {
    id: 'reg-antitrust',
    subject: 'Antitrust',
    prompt: 'Name a type of antitrust violation or anticompetitive practice',
    learn: 'Sherman Act §1 bans agreements in restraint of trade. Price fixing, bid rigging and market allocation among competitors are per se illegal. Sherman Act §2 bans monopolization and attempted monopolization. The Clayton Act targets anticompetitive mergers, certain tying and exclusive dealing, and interlocking directorates.',
    answers: `
1 Price fixing | price-fixing | fixing prices
1 Monopolization | monopoly | monopolizing
2 Bid rigging | bid-rigging | collusive bidding
2 Market allocation | market division | dividing markets | customer allocation | territorial allocation
2 Cartel | cartels | collusion
2 Tying | tie in | tying arrangement | tie-in sales | bundling
2 Predatory pricing | predation
2 Anticompetitive merger | merger | mergers | acquisitions that lessen competition | mergers and acquisitions
3 Group boycott | boycott | concerted refusal to deal
3 Exclusive dealing | exclusive dealing contracts
3 Resale price maintenance | rpm | vertical price fixing | minimum resale price
3 Attempted monopolization | attempt to monopolize
3 Price discrimination | robinson patman
3 Refusal to deal | refusal to supply
4 Interlocking directorates | interlocking directors | section 8
4 No-poach agreements | no poach | no hire agreements
4 Wage fixing | wage-fixing
4 Monopsony | monopsony power | buyer power
4 Gun jumping | premature integration
4 Conspiracy to monopolize
4 Information exchange | exchanging competitively sensitive information
4 Self-preferencing | self preferencing
4 Abuse of dominance | abuse of dominant position | article 102
4 Margin squeeze | price squeeze
4 Loyalty rebates | fidelity rebates | loyalty discounts
5 Pay-for-delay | reverse payment settlement | reverse payment
5 Hub-and-spoke conspiracy | hub and spoke
5 Essential facilities | essential facilities doctrine
5 Most-favored-nation clauses | mfn clauses | parity clauses
5 Killer acquisitions | killer acquisition
5 Sham litigation | sham petitioning
5 Algorithmic collusion | algorithmic pricing
5 Product hopping | evergreening
5 Excessive pricing | unfair pricing
5 Unfair methods of competition | section 5 ftc act
5 Patent pooling | patent pool
5 Exclusionary conduct | exclusionary practices
5 Market foreclosure | foreclosure
`,
  },
  {
    id: 'reg-employment',
    subject: 'Employment Law',
    prompt: 'Name a characteristic protected from employment discrimination under U.S. federal law',
    learn: 'Title VII (1964) covers race, color, religion, sex and national origin. Bostock v. Clayton County (2020) held that “sex” includes sexual orientation and gender identity. The ADEA protects workers aged 40 and over. The ADA covers disability. GINA covers genetic information. USERRA protects military service.',
    answers: `
1 Race
1 Sex | gender
1 Religion | religious belief | creed
1 Disability | handicap
1 Age | age over 40 | over 40 | 40 and over
2 National origin | nationality | ethnicity | ancestry
2 Color | skin color | colour
2 Pregnancy | pregnant
2 Sexual orientation | being gay | lgbt
3 Gender identity | transgender status | being transgender
3 Genetic information | genetics | dna | genetic
3 Veteran status | military service | uniformed service | military status
3 Citizenship status | citizenship | immigration status :: Under the Immigration and Nationality Act, with limits
4 Retaliation :: Protected activity, not a characteristic, but covered by every statute
4 Equal pay | pay | wages
4 Union membership | union activity | concerted activity | protected concerted activity
5 Lactation | breastfeeding | nursing
5 Pregnancy-related conditions | pregnant workers fairness act | pwfa
5 Association with a protected person | associational discrimination | association
5 Bankruptcy status | bankruptcy
5 Jury service | serving on a jury
5 Whistleblowing | whistleblower | whistleblower status
5 Political affiliation :: Federal employees only
5 Marital status :: Federal employees and many states
`,
  },
  {
    id: 'family-divorce-grounds',
    subject: 'Family Law',
    prompt: 'Name a ground for divorce or annulment',
    learn: 'Every U.S. state now allows no-fault divorce, usually for “irreconcilable differences” or an “irretrievable breakdown”. California went first in 1970, and New York was last in 2010. Many states keep fault grounds such as adultery, cruelty and desertion. Annulment treats a marriage as void or voidable, for example for bigamy, fraud or lack of capacity.',
    answers: `
1 Adultery | infidelity | cheating
1 Irreconcilable differences | no fault | no fault divorce
2 Irretrievable breakdown | irretrievable breakdown of the marriage | breakdown of the marriage
2 Cruelty | cruel and inhuman treatment | mental cruelty | extreme cruelty | abuse | domestic violence
2 Desertion | abandonment
2 Separation | living separate and apart | separate and apart | living apart
2 Bigamy | already married | polygamy
3 Fraud | fraud in the inducement
3 Imprisonment | incarceration | felony conviction | conviction of a felony
3 Impotence | inability to consummate | non consummation | nonconsummation
3 Insanity | mental illness | incurable insanity
3 Duress | coercion | forced marriage
3 Underage | nonage | lack of age | under age
3 Habitual drunkenness | alcoholism | habitual intoxication | addiction | drug addiction
4 Consanguinity | incest | too closely related
4 Lack of capacity | incapacity | lack of consent
4 Unreasonable behaviour | unreasonable behavior
4 Willful refusal to consummate | refusal to consummate
4 Neglect | nonsupport | failure to support | non support
4 Incompatibility
5 Concealed pregnancy | pregnancy by another
5 Venereal disease | sexually transmitted disease | std
5 Sham marriage | jest | marriage in jest
5 Gender recognition certificate
5 Mistake as to identity | mistaken identity
`,
  },
  {
    id: 'bankruptcy-chapters',
    subject: 'Commercial Law',
    prompt: 'Name a chapter of the U.S. Bankruptcy Code (by number or purpose)',
    learn: 'Chapter 7 is liquidation. Chapter 11 is reorganization, usually for businesses, with Subchapter V streamlining it for small businesses since 2020. Chapter 13 is a wage-earner repayment plan. Chapter 9 covers municipalities (Detroit, 2013). Chapter 12 covers family farmers and fishermen. Chapter 15 covers cross-border cases. Chapters 1, 3 and 5 hold general provisions.',
    ignore: ['chapter', 'bankruptcy'],
    answers: `
1 Chapter 7 — Liquidation | 7 | liquidation | straight bankruptcy
1 Chapter 11 — Reorganization | 11 | reorganization | business reorganization
1 Chapter 13 — Wage earner’s plan | 13 | wage earner | repayment plan | individual debt adjustment
3 Chapter 9 — Municipalities | 9 | municipal | municipality | municipal bankruptcy
4 Chapter 12 — Family farmers and fishermen | 12 | family farmers | farmers | fishermen
4 Chapter 15 — Cross-border insolvency | 15 | cross border | ancillary | foreign proceedings | international
4 Subchapter V | subchapter 5 | small business reorganization | small business
5 Chapter 1 — General provisions | 1 | general provisions
5 Chapter 3 — Case administration | 3 | case administration
5 Chapter 5 — Creditors, debtors and the estate | 5 | creditors debtor and the estate | creditors and the estate
`,
  },
  {
    id: 'admin-agencies',
    subject: 'Administrative Law',
    prompt: 'Name a U.S. federal agency that makes or enforces regulations',
    learn: 'Agencies exercise delegated legislative power through rulemaking, usually notice-and-comment under the APA (5 U.S.C. §553), and judicial-style power through adjudication. Independent agencies such as the SEC, FTC and FCC are led by multi-member commissions, though the Supreme Court has been narrowing removal protections.',
    ignore: ['us', 'federal', 'the', 'of', 'department', 'administration', 'agency', 'commission'],
    answers: `
1 Environmental Protection Agency | epa
1 Securities and Exchange Commission | sec
1 Internal Revenue Service | irs
1 Food and Drug Administration | fda
2 Federal Trade Commission | ftc
2 Federal Communications Commission | fcc
2 Occupational Safety and Health Administration | osha
2 Federal Aviation Administration | faa
2 Consumer Financial Protection Bureau | cfpb
2 Department of Justice | doj | justice department
2 Federal Reserve | fed | federal reserve board
3 National Labor Relations Board | nlrb
3 Equal Employment Opportunity Commission | eeoc
3 Federal Energy Regulatory Commission | ferc
3 National Highway Traffic Safety Administration | nhtsa
3 Commodity Futures Trading Commission | cftc
3 Drug Enforcement Administration | dea
3 Immigration and Customs Enforcement | ice
3 Social Security Administration | ssa
3 Department of Homeland Security | dhs
3 Transportation Security Administration | tsa
3 Department of Labor | dol | labor department
3 Department of Education | education department
3 Department of Health and Human Services | hhs
3 Bureau of Alcohol, Tobacco, Firearms and Explosives | atf
3 US Patent and Trademark Office | uspto | patent office
4 Nuclear Regulatory Commission | nrc
4 Federal Deposit Insurance Corporation | fdic
4 Office of the Comptroller of the Currency | occ
4 Consumer Product Safety Commission | cpsc
4 Federal Election Commission | fec
4 Centers for Medicare & Medicaid Services | cms
4 US Citizenship and Immigration Services | uscis
4 Customs and Border Protection | cbp
4 Federal Railroad Administration | fra
4 Federal Motor Carrier Safety Administration | fmcsa
4 Department of Agriculture | usda
4 Fish and Wildlife Service | fws | us fish and wildlife service
4 Bureau of Land Management | blm
4 Office of Foreign Assets Control | ofac
4 Financial Crimes Enforcement Network | fincen
4 Mine Safety and Health Administration | msha
4 Copyright Office | us copyright office
4 Office of Personnel Management | opm
4 Federal Housing Finance Agency | fhfa
5 Surface Transportation Board | stb
5 Federal Maritime Commission | fmc
5 Pipeline and Hazardous Materials Safety Administration | phmsa
5 Merit Systems Protection Board | mspb
5 Federal Labor Relations Authority | flra
5 Postal Regulatory Commission | prc
5 National Credit Union Administration | ncua
5 Bureau of Ocean Energy Management | boem
5 Bureau of Safety and Environmental Enforcement | bsee
5 Office of Surface Mining Reclamation and Enforcement | osmre
5 Alcohol and Tobacco Tax and Trade Bureau | ttb
5 Federal Mine Safety and Health Review Commission
5 Occupational Safety and Health Review Commission | oshrc
5 US International Trade Commission | itc | usitc
5 Committee on Foreign Investment in the United States | cfius
5 Public Company Accounting Oversight Board | pcaob
5 Financial Industry Regulatory Authority | finra :: A private self-regulator overseen by the SEC
5 Federal Transit Administration | fta
5 National Marine Fisheries Service | noaa fisheries | nmfs
5 Army Corps of Engineers | corps of engineers | usace
`,
  },
  {
    id: 'uk-famous-cases',
    subject: 'English Law',
    prompt: 'Name a famous case from English (or UK) law',
    learn: 'English case law underpins the whole common-law world. Donoghue v. Stevenson (1932) created modern negligence. R v. Dudley and Stephens (1884) held that necessity is no defense to murder. Entick v. Carrington (1765) limited state power to search. Somerset v. Stewart (1772) held that slavery had no basis in English common law.',
    answers: `
1 Donoghue v. Stevenson | donoghue | snail in the bottle
1 Carlill v. Carbolic Smoke Ball Co. | carlill | carbolic smoke ball
2 Hadley v. Baxendale | hadley
2 Rylands v. Fletcher
2 R v. Dudley and Stephens | dudley and stephens | dudley | mignonette case
2 Salomon v. Salomon & Co. | salomon
2 R (Miller) v. Secretary of State for Exiting the EU | miller | gina miller | miller case | miller v prime minister | miller 2
3 Entick v. Carrington | entick
3 Somerset v. Stewart | somerset | somersett | somersetts case
3 Caparo Industries v. Dickman | caparo
3 Hedley Byrne & Co. v. Heller & Partners | hedley byrne
3 Bolam v. Friern Hospital Management Committee | bolam
3 Associated Provincial Picture Houses v. Wednesbury Corporation | wednesbury
3 Balfour v. Balfour | balfour
3 Pepper v. Hart
3 R v. R | marital rape case
3 Gillick v. West Norfolk and Wisbech AHA | gillick
3 Central London Property Trust v. High Trees | high trees
3 Wagon Mound (No. 1) | wagon mound | overseas tankship v morts dock
3 Montgomery v. Lanarkshire Health Board | montgomery
4 Factortame | r v secretary of state for transport ex parte factortame
4 Council of Civil Service Unions v. Minister for the Civil Service | gchq case | ccsu
4 Ghaidan v. Godin-Mendoza | ghaidan
4 Re A (Conjoined Twins) | conjoined twins case | re a
4 Airedale NHS Trust v. Bland | bland | tony bland
4 Stack v. Dowden
4 Street v. Mountford
4 Tulk v. Moxhay
4 Pharmaceutical Society of Great Britain v. Boots | boots
4 Fisher v. Bell
4 Partridge v. Crittenden
4 Foss v. Harbottle
4 Bolton v. Stone
4 Nettleship v. Weston
4 Ivey v. Genting Casinos | ivey
4 R v. Woollin | woollin
4 R v. Cunningham | cunningham
4 R v. Brown | brown
4 M’Naghten’s Case | mnaghten | mcnaghten
4 Stilk v. Myrick
4 Foakes v. Beer
4 Williams v. Roffey Bros | williams v roffey
4 Mabo v. Queensland (No 2) | mabo :: Australian, but a common-law landmark
4 Bushell’s Case | bushells case
4 Case of Proclamations | proclamations
4 Prohibitions del Roy | prohibitions del roy
4 Dr. Bonham’s Case | dr bonhams case | bonham
4 Shelley’s Case | rule in shelleys case
4 Slade’s Case | slades case
5 Bromley London BC v. GLC | fares fair case
5 Anisminic v. Foreign Compensation Commission | anisminic
5 Ridge v. Baldwin
5 Padfield v. Minister of Agriculture | padfield
5 Liversidge v. Anderson | liversidge
5 Shaw v. DPP | ladies directory case
5 Knuller v. DPP | knuller
5 Fagan v. Metropolitan Police Commissioner | fagan
5 R v. Jogee | jogee
5 R v. G | r v g and another
5 R v. Hancock and Shankland | hancock and shankland
5 R v. Nedrick | nedrick
5 Adams v. Cape Industries | adams v cape
5 Prest v. Petrodel | prest
5 Royal College of Nursing v. DHSS | rcn v dhss
5 Robinson v. Chief Constable of West Yorkshire | robinson
5 Smith v. Hughes
5 Heydon’s Case | heydons case
5 Sweet v. Parsley
5 Hughes v. Lord Advocate
5 Barnett v. Chelsea & Kensington HMC | barnett
5 McLoughlin v. O’Brian | mcloughlin
5 Alcock v. Chief Constable of South Yorkshire | alcock | hillsborough case
5 Photo Production v. Securicor | photo production
5 L’Estrange v. Graucob | lestrange
5 Interfoto Picture Library v. Stiletto | interfoto
5 Hochster v. De La Tour | hochster
5 Bell v. Lever Brothers | bell v lever
5 Errington v. Errington | errington
5 Lloyds Bank v. Rosset | rosset
5 Jones v. Kernott | kernott
5 Re Diplock | diplock
5 Keech v. Sandford | keech
5 Boardman v. Phipps | boardman
5 Saunders v. Vautier
5 Milroy v. Lord | milroy
5 Barclays Bank v. Quistclose | quistclose
5 Regal (Hastings) v. Gulliver | regal hastings
5 R (Jackson) v. Attorney General | jackson v attorney general | hunting act case
5 R (UNISON) v. Lord Chancellor | unison
5 R (Evans) v. Attorney General | evans | prince charles letters case
5 Cherry v. Advocate General | cherry
`,
  },
  {
    id: 'legal-documents',
    subject: 'Legal Practice',
    prompt: 'Name a document or filing commonly drafted by lawyers',
    learn: 'Litigators draft pleadings (the complaint, answer and reply), motions, briefs and discovery requests. Transactional lawyers draft contracts, NDAs, leases, operating agreements and deeds. Estate planners draft wills, trusts and powers of attorney. Each format has its own conventions.',
    answers: `
1 Contract | agreement
1 Will | last will and testament
1 Complaint | petition | statement of claim | claim form
2 Brief | legal brief | appellate brief
2 Motion
2 Non-disclosure agreement | nda | confidentiality agreement
2 Lease | rental agreement | tenancy agreement
2 Deed
2 Power of attorney | poa | lasting power of attorney | durable power of attorney
2 Trust | trust instrument | trust deed | trust agreement
2 Affidavit | sworn statement | declaration
3 Answer | defence | defense | response
3 Memorandum of law | legal memo | memo | memorandum
3 Prenuptial agreement | prenup | premarital agreement
3 Settlement agreement | release
3 Subpoena
3 Interrogatories
3 Cease and desist letter | cease and desist | demand letter | letter before action
3 Articles of incorporation | certificate of incorporation | articles of organization | articles of association | charter
3 Bylaws | by laws
3 Operating agreement | llc agreement
3 Partnership agreement
3 Employment agreement | employment contract
3 Terms of service | terms and conditions | terms of use
3 Privacy policy
3 Opinion letter | legal opinion
4 Living will | advance directive | healthcare directive
4 Promissory note | note
4 Purchase agreement | share purchase agreement | asset purchase agreement | merger agreement | spa | apa
4 Indemnity agreement | indemnification agreement
4 Shareholders’ agreement | shareholders agreement | stockholders agreement
4 Retainer agreement | engagement letter | fee agreement
4 Notice of appeal
4 Writ | petition for writ | habeas petition
4 Codicil
4 Letter of intent | loi | term sheet | heads of terms
4 Licence agreement | license agreement | licensing agreement
4 Guaranty | guarantee
4 Security agreement | ucc 1 | financing statement
4 Mortgage | deed of trust
4 Bill of sale
4 Quitclaim deed
4 Proxy statement | proxy
4 Prospectus | registration statement | s 1 | offering memorandum
4 Restraining order | protective order | injunction
5 Amicus brief | amicus curiae brief
5 Certiorari petition | cert petition | petition for certiorari
5 Interpleader complaint
5 Lis pendens | notice of pendency
5 Lien | mechanics lien
5 Escrow agreement
5 Novation agreement
5 Side letter
5 Disclosure schedule | disclosure letter
5 Bill of particulars
5 Indictment | information
5 Plea agreement | plea bargain
5 Sentencing memorandum
5 Jury instructions | charge to the jury
5 Verdict form
5 Joint venture agreement
5 Board resolution | written consent | minutes
5 Stock purchase warrant | warrant
5 SAFE | simple agreement for future equity
5 Convertible note
5 Power of sale
5 Bill of exchange
5 Deed of variation
5 Statutory declaration
5 Apostille
`,
  },
]
