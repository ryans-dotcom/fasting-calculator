export default [
  {
    id: 'con-first-amendment',
    subject: 'Constitutional Law',
    prompt: 'Name a right or protection in the First Amendment',
    learn: 'The First Amendment protects five freedoms: religion (both the Establishment and Free Exercise Clauses), speech, press, assembly, and petitioning the government for a redress of grievances. Freedom of association and expressive conduct are recognised as implied protections.',
    ignore: ['freedom', 'right', 'to'],
    answers: `
1 Freedom of speech | speech | free speech
1 Freedom of religion | religion | religious freedom
2 Freedom of the press | press | free press
2 Freedom of assembly | assembly | peaceable assembly | assemble
3 Right to petition the government | petition | petition for redress of grievances | redress of grievances
3 Free Exercise Clause | free exercise | free exercise of religion
3 Establishment Clause | establishment | no establishment of religion | separation of church and state
4 Freedom of association | association | expressive association
4 Expressive conduct | symbolic speech
5 Right not to speak | compelled speech | freedom from compelled speech
5 Freedom of belief | freedom of thought
`,
  },
  {
    id: 'con-bill-of-rights',
    subject: 'Constitutional Law',
    prompt: 'Name a right protected by the Bill of Rights (Amendments 1–10)',
    learn: 'The first ten amendments were ratified in 1791. Most of them have been “incorporated” against the states through the Fourteenth Amendment’s Due Process Clause. Exceptions include the Third Amendment, the Fifth Amendment grand jury right, and the Seventh Amendment civil jury right.',
    ignore: ['right', 'to', 'freedom', 'from', 'against'],
    answers: `
1 Freedom of speech | speech | free speech
1 Right to bear arms | bear arms | keep and bear arms | gun rights | right to keep and bear arms
1 Right to remain silent | privilege against self incrimination | self incrimination | silence | plead the fifth | remain silent
2 Freedom of religion | religion
2 Freedom of the press | press
2 Protection against unreasonable searches and seizures | unreasonable searches and seizures | search and seizure | unreasonable search | unreasonable searches
2 Right to counsel | counsel | right to an attorney | right to a lawyer | lawyer | attorney
2 Right to a jury trial | jury trial | trial by jury | jury
2 Due process | due process of law
2 Cruel and unusual punishment | no cruel and unusual punishment
2 Double jeopardy | protection against double jeopardy
3 Speedy trial | right to a speedy trial
3 Freedom of assembly | assembly
3 Public trial | right to a public trial
3 Excessive bail | no excessive bail | bail
3 Just compensation | takings | takings clause | eminent domain
3 Right to confront witnesses | confrontation | confrontation clause | confront witnesses
3 Warrant requirement | warrants | probable cause | warrant
4 Right to petition | petition | petition the government
4 No quartering of soldiers | quartering | quartering soldiers | third amendment
4 Grand jury indictment | grand jury | indictment
4 Impartial jury | right to an impartial jury
4 Excessive fines | no excessive fines
4 Civil jury trial | seventh amendment | jury in civil cases
4 Rights retained by the people | ninth amendment | unenumerated rights
4 Reserved powers | tenth amendment | states rights | powers reserved to the states
5 Notice of accusation | right to be informed of the accusation | informed of the nature and cause of the accusation
5 Compulsory process | compulsory process for obtaining witnesses | right to call witnesses
5 Vicinage | trial in the district where the crime was committed
`,
  },
  {
    id: 'con-later-amendments',
    subject: 'Constitutional Law',
    prompt: 'Name a constitutional amendment from 11 to 27 (by number or subject)',
    learn: 'The Reconstruction Amendments (13, 14, 15) abolished slavery, guaranteed equal protection and due process, and barred race discrimination in voting. The 19th secured women’s suffrage in 1920. The 27th, on congressional pay, was proposed in 1789 and ratified in 1992, 202 years later.',
    ignore: ['amendment', 'the'],
    answers: `
1 13th — Abolition of slavery | 13 | abolished slavery | abolition of slavery | slavery
1 14th — Equal protection and due process | 14 | equal protection | citizenship | birthright citizenship
1 19th — Women’s suffrage | 19 | womens suffrage | women's right to vote | women vote | womens right to vote | suffrage
2 15th — No race discrimination in voting | 15 | right to vote regardless of race | race and voting | black suffrage
2 18th — Prohibition | 18 | prohibition | alcohol ban
2 21st — Repeal of Prohibition | 21 | repeal of prohibition | repealed prohibition
3 22nd — Presidential term limits | 22 | term limits | two term limit | presidential term limits
3 26th — Voting age of 18 | 26 | voting age | vote at 18 | voting age 18
3 16th — Federal income tax | 16 | income tax
3 25th — Presidential succession and disability | 25 | presidential succession | presidential disability | succession
4 17th — Direct election of senators | 17 | direct election of senators | senators elected
4 24th — Abolition of poll taxes | 24 | poll tax | poll taxes
4 20th — Lame duck amendment | 20 | lame duck | inauguration date | start of terms
4 11th — State sovereign immunity | 11 | sovereign immunity | suits against states
4 12th — Separate electoral votes for president and VP | 12 | electoral college | electoral votes | separate ballots for president and vice president
5 23rd — Electoral votes for DC | 23 | dc electoral votes | district of columbia electors | electors for dc
5 27th — Congressional pay changes | 27 | congressional pay | congressional compensation | pay raises
`,
  },
  {
    id: 'con-congress-powers',
    subject: 'Constitutional Law',
    prompt: 'Name a power given to Congress in Article I, Section 8',
    learn: 'Article I, §8 lists about eighteen powers. The Commerce Clause and the Taxing and Spending powers have been the most expansive. The Necessary and Proper Clause, upheld in McCulloch v. Maryland (1819), gives Congress the means to carry out the others.',
    ignore: ['power', 'to', 'clause', 'congress'],
    answers: `
1 Regulate interstate commerce | commerce | commerce clause | regulate commerce | interstate commerce
1 Declare war | war | declare war
1 Tax | taxing power | taxing | lay and collect taxes | taxes | taxation
2 Coin money | money | coin money and regulate its value | print money | currency
2 Raise and support armies | army | armies | raise an army | military
2 Necessary and Proper Clause | necessary and proper | elastic clause | necessary and proper clause
2 Borrow money | borrow | borrowing
3 Provide and maintain a navy | navy | maintain a navy
3 Establish post offices | post offices | post office | postal service | post roads
3 Spend for the general welfare | spending | spending power | general welfare | spending clause
3 Establish rules of naturalization | naturalization | immigration | citizenship
3 Grant patents and copyrights | patents | copyrights | intellectual property | ip clause | copyright clause | progress clause
4 Establish uniform bankruptcy laws | bankruptcy | bankruptcies
4 Constitute lower federal courts | inferior courts | create federal courts | lower courts | constitute tribunals
4 Regulate commerce with foreign nations | foreign commerce
4 Regulate commerce with Indian tribes | indian commerce | commerce with indian tribes | tribes
4 Call forth the militia | militia | call the militia
4 Govern the District of Columbia | district of columbia | dc | seat of government | exclusive legislation
5 Punish counterfeiting | counterfeiting
5 Fix standards of weights and measures | weights and measures
5 Punish piracies and felonies on the high seas | piracy | high seas | offenses against the law of nations
5 Grant letters of marque and reprisal | letters of marque | marque and reprisal | reprisal
5 Make rules for captures on land and water | captures
5 Regulate the land and naval forces | rules for the military | govern the armed forces | military regulation
5 Organize, arm and discipline the militia | organize the militia | arm the militia
`,
  },
  {
    id: 'con-president-powers',
    subject: 'Constitutional Law',
    prompt: 'Name a power or duty of the President under Article II',
    learn: 'Article II vests “the executive Power” in the President. The President is commander in chief, grants pardons, makes treaties and appointments (with Senate advice and consent), receives ambassadors, gives the State of the Union, and must “take Care that the Laws be faithfully executed”. The veto power actually sits in Article I, §7.',
    ignore: ['power', 'to', 'clause', 'president'],
    answers: `
1 Commander in chief | commander in chief of the armed forces | command the military
1 Veto | veto bills | veto power :: Technically found in Article I, §7
1 Pardon | pardons | grant pardons | reprieves | pardons and reprieves | clemency
2 Make treaties | treaties | treaty
2 Appoint officers | appointments | appoint judges | nominate judges | appoint ambassadors | appointment
2 Take Care Clause | take care | faithfully execute the laws | enforce the laws | execute the laws
3 State of the Union | state of the union address
3 Receive ambassadors | receive ambassadors and public ministers | recognize foreign governments
3 Recess appointments | recess appointment
3 Convene Congress | convene both houses | call special session
4 Require written opinions of department heads | opinion clause | opinions in writing
4 Adjourn Congress | adjourn both houses
4 Commission officers | commission all officers
4 Executive power | vesting clause | executive power clause
5 Recommend measures to Congress | recommendation clause | recommend legislation
`,
  },
  {
    id: 'con-landmark-scotus',
    subject: 'Constitutional Law',
    prompt: 'Name a landmark U.S. Supreme Court case',
    learn: 'Marbury v. Madison (1803) established judicial review. Brown v. Board of Education (1954) overturned “separate but equal”. Dobbs v. Jackson Women’s Health (2022) overruled Roe v. Wade (1973).',
    answers: `
1 Marbury v. Madison | marbury
1 Brown v. Board of Education | brown v board | brown
1 Roe v. Wade | roe
1 Miranda v. Arizona | miranda
2 Plessy v. Ferguson | plessy
2 Dred Scott v. Sandford | dred scott
2 Gideon v. Wainwright | gideon
2 Obergefell v. Hodges | obergefell
2 Dobbs v. Jackson Women’s Health Organization | dobbs
2 Citizens United v. FEC | citizens united
2 McCulloch v. Maryland | mcculloch
2 Loving v. Virginia | loving
3 Mapp v. Ohio | mapp
3 Gibbons v. Ogden | gibbons
3 Bush v. Gore
3 District of Columbia v. Heller | heller | dc v heller
3 Korematsu v. United States | korematsu
3 Lochner v. New York | lochner
3 Griswold v. Connecticut | griswold
3 Tinker v. Des Moines | tinker
3 New York Times Co. v. Sullivan | new york times v sullivan | nyt v sullivan
3 United States v. Nixon | us v nixon | nixon tapes case
3 Youngstown Sheet & Tube Co. v. Sawyer | youngstown | steel seizure case
3 Terry v. Ohio | terry
3 Lawrence v. Texas | lawrence
3 Planned Parenthood v. Casey | casey
3 Chevron v. NRDC | chevron
4 Baker v. Carr | baker v carr
4 Reynolds v. Sims
4 Wickard v. Filburn | wickard
4 Katz v. United States | katz
4 Texas v. Johnson
4 Brandenburg v. Ohio | brandenburg
4 Schenck v. United States | schenck
4 West Virginia State Board of Education v. Barnette | barnette | west virginia v barnette
4 Engel v. Vitale | engel
4 Lemon v. Kurtzman | lemon
4 United States v. Lopez | lopez
4 NFIB v. Sebelius | nfib | obamacare case
4 Shelby County v. Holder | shelby county
4 Bostock v. Clayton County | bostock
4 Regents of the University of California v. Bakke | bakke
4 Students for Fair Admissions v. Harvard | sffa | students for fair admissions | sffa v harvard
4 Loper Bright Enterprises v. Raimondo | loper bright
4 Trump v. United States | presidential immunity case
4 Kelo v. City of New London | kelo
4 Gonzales v. Raich | raich
4 Cooper v. Aaron
4 Furman v. Georgia | furman
4 Gregg v. Georgia | gregg
4 Hamdi v. Rumsfeld | hamdi
4 West Coast Hotel Co. v. Parrish | west coast hotel
4 Bowers v. Hardwick | bowers
5 Martin v. Hunter’s Lessee | martin v hunters lessee
5 Slaughter-House Cases | slaughterhouse cases | slaughter house cases
5 The Civil Rights Cases | civil rights cases
5 Schechter Poultry Corp. v. United States | schechter poultry | sick chicken case
5 United States v. Carolene Products | carolene products | footnote four
5 Shelley v. Kraemer | shelley v kraemer
5 Heart of Atlanta Motel v. United States | heart of atlanta
5 Trustees of Dartmouth College v. Woodward | dartmouth college
5 Charles River Bridge v. Warren Bridge | charles river bridge
5 Muller v. Oregon
5 Romer v. Evans | romer
5 United States v. Windsor | windsor
5 Boumediene v. Bush | boumediene
5 INS v. Chadha | chadha
5 Morrison v. Olson
5 Printz v. United States | printz
5 South Dakota v. Dole
5 Clinton v. City of New York
5 Hirabayashi v. United States | hirabayashi
5 Sweatt v. Painter
5 Atkins v. Virginia
5 Roper v. Simmons
5 Mathews v. Eldridge
5 Goldberg v. Kelly
5 Hernandez v. Texas
5 Fletcher v. Peck
5 Worcester v. Georgia
5 Ex parte Milligan | milligan
5 Hammer v. Dagenhart
5 Buck v. Bell
5 Pierce v. Society of Sisters
5 Meyer v. Nebraska
5 Moore v. Harper
5 303 Creative v. Elenis | 303 creative
5 New York State Rifle & Pistol Association v. Bruen | bruen
5 Kennedy v. Bremerton School District | kennedy v bremerton
`,
  },
  {
    id: 'con-chief-justices',
    subject: 'Courts & Judges',
    prompt: 'Name a Chief Justice of the United States',
    learn: 'There have been 17 Chief Justices, from John Jay (1789) to John Roberts (2005–). John Marshall served longest at 34 years. William Howard Taft is the only person to have been both President and Chief Justice.',
    ignore: ['chief', 'justice', 'john'],
    answers: `
1 John Roberts | roberts | john g roberts
1 John Marshall | marshall
1 Earl Warren | warren
2 William Rehnquist | rehnquist
2 William Howard Taft | taft
2 John Jay | jay
3 Warren Burger | burger
3 Roger Taney | taney | roger b taney
3 Charles Evans Hughes | hughes
4 Salmon P. Chase | salmon chase | chase
4 Harlan Fiske Stone | stone | harlan stone
4 Fred Vinson | vinson
4 Oliver Ellsworth | ellsworth
5 John Rutledge | rutledge
5 Morrison Waite | waite
5 Melville Fuller | fuller
5 Edward Douglass White | edward white | white
`,
  },
  {
    id: 'con-justices-roberts-court',
    subject: 'Courts & Judges',
    prompt: 'Name a Justice who has served on the Roberts Court (2005 onward)',
    learn: 'The Roberts Court began when John Roberts became Chief Justice on September 29, 2005. Sandra Day O’Connor served until January 2006. Its justices have included Stevens, Souter, Kennedy, Scalia, Ginsburg and Breyer, alongside the current bench.',
    ignore: ['justice'],
    answers: `
1 Ruth Bader Ginsburg | ginsburg | rbg | ruth ginsburg
1 Clarence Thomas | thomas
1 John Roberts | roberts
2 Antonin Scalia | scalia
2 Sonia Sotomayor | sotomayor
2 Brett Kavanaugh | kavanaugh
2 Amy Coney Barrett | barrett | acb
2 Samuel Alito | alito
2 Elena Kagan | kagan
2 Neil Gorsuch | gorsuch
3 Ketanji Brown Jackson | jackson | kbj
3 Anthony Kennedy | kennedy
3 Stephen Breyer | breyer
4 Sandra Day O’Connor | oconnor | sandra day oconnor
4 John Paul Stevens | stevens
4 David Souter | souter
`,
  },
  {
    id: 'con-scrutiny-classes',
    subject: 'Constitutional Law',
    prompt: 'Name a level of judicial scrutiny or a classification that triggers heightened scrutiny',
    learn: 'Equal protection review comes in three main tiers. Strict scrutiny applies to suspect classes (race, national origin, and, for state laws, alienage) and to fundamental rights. Intermediate scrutiny applies to sex and to non-marital birth (“legitimacy”). Rational basis covers everything else.',
    ignore: ['scrutiny', 'review', 'classification', 'based', 'on'],
    answers: `
1 Strict scrutiny | strict
1 Rational basis | rational basis review | rational basis test | rational relationship
2 Intermediate scrutiny | intermediate | heightened scrutiny | middle tier
2 Race | racial classifications
3 National origin
3 Sex | gender | sex discrimination | gender discrimination
3 Fundamental rights | fundamental right
4 Alienage | citizenship status | noncitizens
4 Ethnicity | ancestry
4 Rational basis with bite | rational basis plus | second order rational basis
4 Legitimacy | illegitimacy | nonmarital children | children born out of wedlock
5 Exceedingly persuasive justification
5 Religion | religious classification
5 Undue burden :: Casey’s standard for abortion regulation, abandoned after Dobbs
`,
  },
  {
    id: 'con-doctrines',
    subject: 'Constitutional Law',
    prompt: 'Name a justiciability or federal-courts doctrine that can keep a case out of court',
    learn: 'Article III limits federal courts to actual “cases or controversies”. Standing (injury, causation, redressability), ripeness, mootness and the political question doctrine enforce that limit. Abstention doctrines such as Younger and Pullman let federal courts defer to state proceedings.',
    ignore: ['doctrine', 'abstention'],
    answers: `
1 Standing | lack of standing
2 Mootness | moot
2 Ripeness | ripe | not ripe
2 Political question | political question doctrine | nonjusticiable political question
3 Sovereign immunity | eleventh amendment immunity
3 Advisory opinions | ban on advisory opinions | no advisory opinions
3 Younger | younger abstention | younger v harris
4 Pullman | pullman abstention | railroad commission v pullman
4 Burford | burford abstention
4 Colorado River | colorado river abstention
4 Rooker-Feldman | rooker feldman
4 Qualified immunity
4 Case or controversy requirement | case or controversy | cases and controversies
5 Prudential standing | third party standing | zone of interests
5 Generalized grievance | taxpayer standing
5 Adequate and independent state ground | independent and adequate state grounds
5 Anti-Injunction Act | anti injunction act
5 Tax Injunction Act
5 Domestic relations exception | probate exception
5 Thibodaux | thibodaux abstention
5 Exhaustion | exhaustion of remedies | exhaustion of administrative remedies
`,
  },
]
