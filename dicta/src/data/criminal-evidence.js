export default [
  {
    id: 'crim-common-law-felonies',
    subject: 'Criminal Law',
    prompt: 'Name a common-law felony',
    learn: 'At common law the felonies were murder, manslaughter, rape, sodomy, robbery, burglary, arson, larceny and mayhem, with escape and rescue sometimes added. Conviction of any of them traditionally meant death and forfeiture of property. Most other crimes were misdemeanors.',
    answers: `
1 Murder
1 Robbery
1 Burglary
1 Arson
2 Rape
2 Manslaughter
2 Larceny | theft
3 Mayhem
4 Sodomy
5 Prison breach | escape | prison break
5 Rescue | rescue of a prisoner
5 Suicide | self murder | felo de se
`,
  },
  {
    id: 'crim-defenses',
    subject: 'Criminal Law',
    prompt: 'Name a defense to a criminal charge',
    learn: 'Justifications (self-defense, defense of others, necessity) say the act was right. Excuses (insanity, duress, infancy) say the actor is not blameworthy. Some defenses, like alibi or mistake of fact, negate an element of the offense. Others, like entrapment and double jeopardy, rest on policy.',
    answers: `
1 Self-defense | self defence | self defense
1 Insanity | not guilty by reason of insanity | ngri | insanity defense
1 Alibi
2 Duress | coercion
2 Entrapment
2 Necessity | choice of evils | lesser of two evils
2 Defense of others | defence of others
3 Intoxication | involuntary intoxication | voluntary intoxication
3 Mistake of fact
3 Infancy | minority | age | being a minor
3 Diminished capacity | diminished responsibility
3 Double jeopardy
3 Statute of limitations
4 Provocation | heat of passion :: Partial — reduces murder to voluntary manslaughter
4 Consent
4 Mistake of law
4 Defense of property | defence of property
4 Abandonment | renunciation | withdrawal
4 Automatism | unconsciousness | sleepwalking
5 Impossibility | legal impossibility
5 De minimis | de minimis infraction
5 Public authority | public authority defense | law enforcement authority
5 Outrageous government conduct
5 Selective prosecution | vindictive prosecution
5 Speedy trial violation | speedy trial
5 Extreme emotional disturbance | eed
5 Battered woman syndrome | battered spouse syndrome | battered person syndrome
5 Jury nullification :: Not a legal defense, but a verdict juries can return
`,
  },
  {
    id: 'crim-homicide',
    subject: 'Criminal Law',
    prompt: 'Name a category or degree of homicide',
    learn: 'Murder needs malice aforethought, which can be intent to kill, intent to cause grievous bodily harm, depraved heart (extreme recklessness), or a death during a felony (felony murder). Voluntary manslaughter is an intentional killing in the heat of passion. Involuntary manslaughter is a reckless or criminally negligent killing.',
    ignore: ['homicide', 'degree'],
    answers: `
1 First-degree murder | first degree murder | 1 | premeditated murder | murder 1
1 Second-degree murder | second degree murder | 2 | murder 2
1 Manslaughter
2 Voluntary manslaughter | heat of passion manslaughter
2 Involuntary manslaughter
2 Felony murder
3 Vehicular homicide | vehicular manslaughter
3 Capital murder | aggravated murder
3 Justifiable homicide | justified homicide
3 Murder
4 Depraved heart murder | depraved heart | depraved indifference murder | extreme indifference murder | abandoned and malignant heart
4 Excusable homicide
4 Criminally negligent homicide | negligent homicide
4 Third-degree murder | third degree murder | 3
5 Misdemeanor manslaughter | unlawful act manslaughter | misdemeanor manslaughter rule | constructive manslaughter
5 Infanticide
5 Gross negligence manslaughter
5 Intent to cause grievous bodily harm murder | intent to cause serious bodily harm | grievous bodily harm murder
5 Corporate manslaughter | corporate homicide
5 Feticide | fetal homicide
5 Lying in wait murder | lying in wait
`,
  },
  {
    id: 'crim-mens-rea',
    subject: 'Criminal Law',
    prompt: 'Name a mental state (mens rea) used in criminal law',
    learn: 'The Model Penal Code uses four culpability levels, from most to least culpable: purposely, knowingly, recklessly and negligently. Common-law terms such as malice, willfully, specific intent and general intent still appear in many statutes.',
    answers: `
1 Intentionally | intent | intentional | intention
1 Knowingly | knowledge | knowing
1 Recklessly | recklessness | reckless
2 Negligently | negligence | criminal negligence | negligent
2 Purposely | purpose | purposefully | purposeful
2 Premeditation | premeditated
3 Malice | maliciously | malicious
3 Malice aforethought
3 Specific intent
3 General intent
3 Willfully | wilfully | willful | wilful | willfulness
4 Strict liability :: No mens rea at all
4 Deliberation | deliberate | deliberately
4 Willful blindness | wilful blindness | deliberate ignorance | conscious avoidance | ostrich instruction
4 Depraved heart | depraved indifference | extreme indifference
4 Transferred intent
4 Scienter
5 Wantonly | wanton | wantonness
5 Gross negligence
5 Oblique intent | indirect intent
5 Corruptly
5 Fraudulent intent | intent to defraud
5 Dishonestly | dishonesty
5 Animus furandi :: Intent to steal
`,
  },
  {
    id: 'crim-inchoate',
    subject: 'Criminal Law',
    prompt: 'Name an inchoate crime or a form of accomplice liability',
    learn: 'The three inchoate offenses are attempt, conspiracy and solicitation: crimes that punish steps toward a target offense. Accomplice liability makes those who aid or abet guilty of the principal’s crime. Pinkerton liability holds conspirators liable for foreseeable crimes committed by co-conspirators.',
    answers: `
1 Attempt | attempted
1 Conspiracy
2 Solicitation | incitement | encouraging or assisting
2 Aiding and abetting | aid and abet | abetting | accomplice liability | accomplice
3 Accessory before the fact | accessory
3 Accessory after the fact
4 Pinkerton liability | pinkerton | pinkerton v united states
4 Principal in the second degree
4 Facilitation | criminal facilitation
4 Misprision of felony | misprision
5 Joint enterprise | common purpose | joint criminal enterprise
5 Possession of burglary tools | possession offenses
5 Wharton’s Rule | whartons rule
5 Compounding a felony | compounding
5 Obstruction of justice | obstruction
`,
  },
  {
    id: 'crim-pro-cases',
    subject: 'Criminal Procedure',
    prompt: 'Name a famous criminal procedure case',
    learn: 'Miranda v. Arizona (1966) requires warnings before custodial interrogation. Gideon (1963) guarantees appointed counsel in felony cases. Mapp (1961) applied the exclusionary rule to the states. Terry (1968) allowed brief stops on reasonable suspicion.',
    answers: `
1 Miranda v. Arizona | miranda
1 Gideon v. Wainwright | gideon
2 Mapp v. Ohio | mapp
2 Terry v. Ohio | terry
2 Brady v. Maryland | brady
3 Katz v. United States | katz
3 Batson v. Kentucky | batson
3 Strickland v. Washington | strickland
3 Escobedo v. Illinois | escobedo
3 Powell v. Alabama | scottsboro boys case
3 Weeks v. United States | weeks
3 Carroll v. United States | carroll
3 Chimel v. California | chimel
3 Riley v. California | riley
3 Wong Sun v. United States | wong sun
4 Carpenter v. United States | carpenter
4 United States v. Jones
4 Kyllo v. United States | kyllo
4 Massiah v. United States | massiah
4 Illinois v. Gates | gates
4 United States v. Leon | leon | good faith exception case
4 Nix v. Williams
4 Crawford v. Washington | crawford
4 Apprendi v. New Jersey | apprendi
4 Dickerson v. United States | dickerson
4 Duncan v. Louisiana
4 Payton v. New York | payton
4 Schneckloth v. Bustamonte | schneckloth | bustamonte
4 Florida v. Jardines | jardines
4 Rochin v. California | rochin
4 Silverthorne Lumber Co. v. United States | silverthorne
4 Olmstead v. United States | olmstead
5 Herring v. United States | herring
5 Hudson v. Michigan
5 Utah v. Strieff | strieff
5 Arizona v. Gant | gant
5 Maryland v. Shatzer | shatzer
5 Berghuis v. Thompkins | berghuis
5 Rhode Island v. Innis | innis
5 Missouri v. Seibert | seibert
5 New York v. Quarles | quarles
5 Ramos v. Louisiana | ramos
5 Blakely v. Washington | blakely
5 United States v. Booker | booker
5 Padilla v. Kentucky
5 Brown v. Mississippi
5 Mempa v. Rhay
5 Argersinger v. Hamlin | argersinger
5 California v. Greenwood | greenwood
5 Smith v. Maryland
5 Delaware v. Prouse | prouse
5 Whren v. United States | whren
5 Minnesota v. Dickerson
5 Coolidge v. New Hampshire | coolidge
5 Horton v. California
5 Franks v. Delaware
`,
  },
  {
    id: 'crim-warrant-exceptions',
    subject: 'Criminal Procedure',
    prompt: 'Name an exception to the Fourth Amendment warrant requirement',
    learn: 'Warrantless searches are “per se unreasonable” unless an exception applies (Katz). The major exceptions are consent, search incident to arrest, automobiles, plain view, exigent circumstances (including hot pursuit), Terry stop-and-frisk, and administrative or special-needs searches such as border checks.',
    ignore: ['exception', 'search', 'doctrine'],
    answers: `
1 Consent | consent search
1 Search incident to arrest | incident to arrest | incident to a lawful arrest | sita
1 Plain view
2 Automobile exception | automobile | vehicle exception | car exception | carroll doctrine
2 Exigent circumstances | exigency | emergency
2 Stop and frisk | terry stop | terry frisk | frisk | pat down
3 Hot pursuit
3 Border search | border | border searches
3 Inventory search | inventory
4 Open fields
4 Plain feel | plain touch
4 Community caretaking
4 Special needs | special needs doctrine | administrative search | administrative searches
4 Checkpoints | sobriety checkpoints | dui checkpoint | roadblocks
4 Protective sweep
4 Emergency aid | emergency aid exception
5 Probation and parole searches | parolee search | probation search
5 Abandoned property | abandonment
5 Closely regulated industry | pervasively regulated business
5 Destruction of evidence | imminent destruction of evidence
5 School searches | new jersey v tlo | tlo
5 Airport screening | airport searches
5 Good faith exception :: Technically an exception to the exclusionary rule
`,
  },
  {
    id: 'evidence-hearsay-exceptions',
    subject: 'Evidence',
    prompt: 'Name a hearsay exception or exemption',
    learn: 'FRE 803 lists exceptions that apply whether or not the declarant is available: present sense impression, excited utterance, state of mind, medical diagnosis, business and public records, and more. FRE 804 exceptions need an unavailable declarant: former testimony, dying declarations and statements against interest. FRE 801(d) defines admissions and certain prior statements as “not hearsay”.',
    ignore: ['exception', 'statement', 'statements'],
    answers: `
1 Excited utterance
1 Dying declaration | statement under belief of imminent death
1 Business records | records of regularly conducted activity | business record
2 Present sense impression
2 Statement against interest | declaration against interest | against interest | against penal interest
2 Admission by a party opponent | party admission | opposing party statement | admission | admissions
2 Public records | public record | official records
2 Former testimony | prior testimony
3 Then-existing state of mind | state of mind | then existing mental emotional or physical condition | mental state
3 Statements for medical diagnosis or treatment | medical diagnosis | medical treatment | statements to doctors
3 Recorded recollection | past recollection recorded
3 Prior inconsistent statement
3 Learned treatise | learned treatises
3 Residual exception | catchall exception | catch all
4 Ancient documents | statements in ancient documents
4 Forfeiture by wrongdoing
4 Prior consistent statement
4 Statement of identification | prior identification | identification
4 Co-conspirator statement | coconspirator statement | co conspirator statements | statement of a coconspirator
4 Market reports | commercial publications
4 Judgment of a previous conviction | judgment of previous conviction | prior conviction judgment
4 Vital statistics | records of vital statistics
4 Absence of a record | absence of business record | absence of public record
5 Family records
5 Records of religious organizations | religious records
5 Marriage certificates | baptismal certificates
5 Statements of personal or family history | family history | pedigree
5 Reputation concerning character | reputation as to character
5 Reputation concerning boundaries | boundaries | reputation concerning general history
5 Records of documents affecting an interest in property | property records
5 Statements in documents affecting an interest in property
5 Adoptive admission | adoptive admissions
5 Vicarious admission | statement by agent or employee
5 Res gestae
`,
  },
  {
    id: 'evidence-privileges',
    subject: 'Evidence',
    prompt: 'Name an evidentiary privilege',
    learn: 'Privileges protect confidential relationships even when the evidence is relevant. In federal court they are governed by “common law… in the light of reason and experience” (FRE 501). Attorney-client privilege is the oldest. Jaffee v. Redmond (1996) recognized a psychotherapist-patient privilege.',
    ignore: ['privilege'],
    answers: `
1 Attorney-client privilege | attorney client | lawyer client | legal professional privilege | legal advice privilege
1 Spousal privilege | marital privilege | husband wife privilege
1 Doctor-patient privilege | physician patient | doctor patient | medical privilege
2 Priest-penitent privilege | clergy penitent | clergy privilege | priest penitent | clergy communicant
2 Privilege against self-incrimination | fifth amendment | self incrimination
2 Psychotherapist-patient privilege | therapist patient | psychotherapist patient | psychologist patient
3 Work product | work product doctrine | litigation privilege
3 Marital communications privilege | marital communications | spousal communications
3 Spousal testimonial privilege | adverse spousal testimony | spousal testimonial
3 Executive privilege
3 Journalist’s privilege | reporters privilege | journalist privilege | press privilege | shield law
4 State secrets privilege | state secrets
4 Deliberative process privilege | deliberative process
4 Informant’s privilege | informer privilege | informants privilege
4 Common interest privilege | joint defense privilege | common interest
5 Accountant-client privilege | accountant client
5 Trade secret privilege | trade secrets
5 Mediation privilege | mediation confidentiality
5 Settlement privilege | without prejudice privilege | settlement negotiations
5 Self-critical analysis privilege | self critical analysis
5 Peer review privilege
5 Speech or Debate Clause | speech or debate | legislative privilege
5 Public interest immunity
`,
  },
  {
    id: 'evidence-objections',
    subject: 'Evidence',
    prompt: 'Name an objection a lawyer can make at trial',
    learn: 'Objections fall into two groups. Objections to the form of a question include leading, compound, argumentative, and asked and answered. Objections to substance include hearsay, relevance, privilege, speculation, lack of foundation and unfair prejudice under FRE 403. An objection must be timely and state its specific ground (FRE 103).',
    ignore: ['objection'],
    answers: `
1 Hearsay
1 Leading | leading question | leading the witness
1 Relevance | irrelevant | relevancy
2 Speculation | calls for speculation | speculative
2 Argumentative | badgering | badgering the witness
2 Asked and answered
3 Lack of foundation | foundation | no foundation
3 Assumes facts not in evidence | assumes facts
3 Compound question | compound
3 Privileged | privilege
3 Unfair prejudice | prejudicial | more prejudicial than probative | 403 | rule 403
3 Nonresponsive | non responsive | unresponsive | move to strike
4 Calls for a narrative | narrative
4 Beyond the scope | outside the scope | scope
4 Best evidence | best evidence rule | original document rule
4 Vague | vague and ambiguous | ambiguous | unintelligible
4 Improper character evidence | character evidence | propensity
4 Calls for a legal conclusion | legal conclusion
4 Improper opinion | lay opinion | improper lay opinion | opinion
4 Lack of personal knowledge | personal knowledge
4 Cumulative | cumulative evidence | needlessly cumulative
4 Misstates the evidence | mischaracterizes the evidence | misstates testimony | mischaracterization
5 Improper impeachment
5 Improper bolstering | bolstering | vouching
5 Authentication | lack of authentication | not authenticated
5 Improper hypothetical | incomplete hypothetical
5 Confrontation Clause | confrontation
5 Parol evidence | parol evidence rule
5 Subsequent remedial measures | remedial measures
5 Settlement offers | compromise offers | offers to compromise
5 Golden rule | golden rule argument :: Asking jurors to put themselves in the party’s shoes
5 Improper refreshing recollection
5 Dead Man’s statute | dead mans statute
`,
  },
  {
    id: 'evidence-impeachment',
    subject: 'Evidence',
    prompt: 'Name a way to impeach a witness',
    learn: 'There are five classic ways to impeach: bias or interest, prior inconsistent statements, prior convictions (FRE 609), character for untruthfulness (FRE 608), and defects in capacity such as perception or memory. Impeachment by contradiction is a sixth, where other evidence shows the witness is wrong.',
    answers: `
1 Prior inconsistent statement | inconsistent statements | prior inconsistent statements | inconsistency
1 Bias | showing bias | motive | interest
1 Prior conviction | criminal record | prior convictions | conviction | criminal convictions
2 Character for untruthfulness | untruthfulness | reputation for untruthfulness | dishonesty | character for truthfulness
2 Contradiction | impeachment by contradiction
3 Lack of perception | perception | sensory defects | poor eyesight | capacity | lack of capacity
3 Memory | faulty memory | poor memory | lack of memory
3 Prior bad acts | specific instances of conduct | bad acts | specific instances
4 Opinion of untruthfulness | opinion testimony on character
4 Reputation | reputation testimony
4 Learned treatise :: Used to impeach experts
4 Mental impairment | intoxication at the time | drug use
5 Prior omission | omission
5 Impeaching hearsay declarant | impeachment of hearsay declarant | rule 806
5 Payment or compensation | paid witness | expert fees
5 Plea deal | cooperation agreement | leniency
`,
  },
]
