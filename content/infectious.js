Rounds.chapter({ id: "infectious", name: "Infectious diseases", model: "bacteria", intro: "Where is the infection, which organism is likely, how sick is the patient, and what is the shortest safe course?" }, String.raw`
# antibiotics | Choosing an antibiotic | 373-374 | bugs
> Site, likely organism, severity, allergy, kidney function. Then set a date to review it.
## What covers what
| Problem | Reliable choices | Remember |
| MRSA | Vancomycin, linezolid, daptomycin, ceftaroline | Daptomycin fails in lungs |
| MSSA | **Cefazolin**, oxacillin | Better than vancomycin |
| Pseudomonas | Piperacillin-tazobactam, cefepime, ceftazidime, meropenem | Not ertapenem or ceftriaxone |
| ESBL gram-negatives | Meropenem | Avoid piperacillin-tazobactam in serious infection |
| Anaerobes | Metronidazole, ampicillin-sulbactam | Not needed for most aspiration pneumonia |
| Enterococcus | Ampicillin, vancomycin | Cephalosporins do not work |
| Atypicals | Azithromycin, doxycycline, levofloxacin | Beta-lactams do not work |
## Penicillin allergy
- About 90% of people with the label can take penicillin. Ask what happened and when.
- Mild old rash: a cephalosporin with a different side chain is fine. **Cefazolin** is safe for nearly all.
- True Stevens-Johnson or DRESS: avoid the whole class.
## Side effects to know
- Fluoroquinolones: tendon, QT, aorta, delirium, low glucose.
- Linezolid: low platelets, serotonin syndrome.
- Cefepime: confusion in kidney failure.
- Trimethoprim-sulfamethoxazole: high potassium, rash, raised creatinine.
- Vancomycin: kidney injury, infusion flushing. Use AUC-based dosing.
## Stewardship
- Cultures before drugs. Review at 48 to 72 hours. Switch to tablets when the patient is improving, absorbing and the site allows.
! Broadening the drug when the real problem is an undrained abscess.
A: Which antibiotics are as good by mouth as by vein? || Fluoroquinolones, linezolid, doxycycline, metronidazole, trimethoprim-sulfamethoxazole and fluconazole.
Q: Blood cultures on vancomycin grow MSSA. What should you do?
+ Change to cefazolin
x Continue vancomycin
x Add gentamicin
x Change to ceftriaxone for ease
= Beta-lactams lower mortality in MSSA bacteremia compared with vancomycin.

# pneumonia | Pneumonia | 249-251 | cap19,capecod
> Decide where to treat, cover pneumococcus and atypicals, and stop at five days if the patient is stable.
## Diagnosis
- New infiltrate plus cough, fever, sputum or breathlessness.
- Test for influenza and COVID-19 in season. In severe disease add blood and sputum cultures, and urine Legionella and pneumococcal antigens.
@plate p389_Image0
## Where?
- CURB-65 of 0 to 1 often means home. Low oxygen, no support or unstable illness means hospital. Use the solver in Tools.
## Treatment
| Place | Regimen |
| Home, healthy | Amoxicillin 1 g three times daily, or doxycycline |
| Home, other illness | Amoxicillin-clavulanate **plus** azithromycin or doxycycline. Or a respiratory fluoroquinolone |
| Ward | Ceftriaxone **plus** azithromycin. Or levofloxacin alone |
| ICU | Ceftriaxone **plus** azithromycin or levofloxacin |
- Add MRSA or Pseudomonas cover only with previous isolation, or recent admission with IV antibiotics. A negative MRSA nasal PCR lets you stop vancomycin.
- **Severe CAP:** hydrocortisone lowered mortality in one large trial. Do not use it for influenza.
- **Influenza in hospital:** oseltamivir at any time.
- Duration is at least 5 days, or 7 for hospital-acquired and ventilator pneumonia.
## Not getting better?
- Wrong organism, wrong diagnosis, or a complication: effusion, abscess, obstruction, TB, clot, drug fever.
! Repeating the chest film after a few days. It clears over weeks. Follow oxygen, pulse and temperature.
A: Aspiration: when do you treat? || Many events cause chemical pneumonitis that settles in 24 to 48 hours. Support first. Treat if signs persist or the patient is very sick. Routine anaerobic cover is not needed without abscess or empyema.
Q: A 60-year-old is admitted to the ward with pneumonia, no unusual risks. What is the regimen?
+ Ceftriaxone plus azithromycin
x Vancomycin plus piperacillin-tazobactam
x Azithromycin alone
x Metronidazole plus ceftriaxone
= It covers pneumococcus, Haemophilus and atypicals. Broad drugs without risk factors cause harm.
Q: Which clue suggests Legionella?
+ Diarrhea, confusion and low sodium with pneumonia
x Currant jelly sputum
x Rash with target lesions
x Foul sputum and poor teeth
= Add travel, hotels and contaminated water. Send the urine antigen, but it only detects serogroup 1.

# uti | Urinary tract infection | 254-255 | uti25
> No urinary symptoms, no treatment. Bacteria in the urine of a confused older person is not proof of infection.
## Who gets treated without symptoms?
- Only pregnant patients and those about to have a urological procedure with bleeding.
| Syndrome | Signs | Treatment |
| Cystitis | Burning, frequency | Nitrofurantoin 5 days, or fosfomycin once, or trimethoprim-sulfamethoxazole 3 days |
| Pyelonephritis, stable | Fever, flank pain | Ciprofloxacin or levofloxacin 5 to 7 days, or trimethoprim-sulfamethoxazole or beta-lactam 7 days |
| Admitted | Vomiting, sepsis | Ceftriaxone. Carbapenem if ESBL risk |
| Prostatitis | Tender prostate | 2 to 4 weeks or longer |
- Nitrofurantoin does not treat kidney infection or work well with very low GFR.
- Still febrile after 72 hours? Image for obstruction or abscess.
## Catheters
- Change a catheter that has been in over 2 weeks and take the culture from the new one. Remove it when you can.
- Cloudy or smelly urine is not an indication for culture.
## Candida in urine
- Usually colonisation. Change the catheter. Treat only with symptoms, low neutrophils or before procedures.
! Sending urine for every fall or confusion. Look for drugs, pain, retention, constipation and dehydration.
A: Pyuria with negative cultures. What do you think of? || Chlamydia or gonorrhea, recent antibiotics, stones, interstitial nephritis, or TB.
Q: An 84-year-old with dementia is slightly more confused, no fever, no urinary symptoms. Urine grows E. coli. What do you do?
+ Look for other causes and observe without antibiotics
x Ciprofloxacin for 7 days
x Nitrofurantoin for 14 days
x Repeat culture daily
= Asymptomatic bacteriuria is common at this age. Treatment does not improve confusion and raises C. difficile risk.

# skin | Skin, bone and soft tissue | 257-261 | ssti14,oviva
> Cellulitis is one-sided. Pain beyond what you see, or rapid spread, means necrotising infection and an operating theatre.
| | Clue | Treatment |
| Cellulitis, no pus | Strep mostly | Cefazolin or cephalexin, 5 days |
| Abscess or pus | Staph, often MRSA | **Drain**, plus trimethoprim-sulfamethoxazole or doxycycline |
| Bite | Pasteurella, anaerobes | Amoxicillin-clavulanate |
| Water exposure | Vibrio, Aeromonas | Doxycycline plus ceftriaxone |
- **Both legs red?** Usually venous stasis. Raise the legs. If redness fades quickly, it is not cellulitis.
- Mark the edge. It often spreads in the first day even when treatment works.
## Necrotising infection
- Severe pain, blisters, crepitus, numb or dusky skin, shock.
- **Surgery now.** Then vancomycin or linezolid, plus piperacillin-tazobactam or a carbapenem, plus **clindamycin** for toxins.
- Normal imaging or a low score does not exclude it.
## Diabetic foot
- Check pulses and probe the wound. **Bone felt with a probe** suggests osteomyelitis.
- Culture deep tissue, not a surface swab. Do not treat uninfected ulcers.
## Osteomyelitis
- MRI is best. Hold antibiotics before bone biopsy if the patient is stable. Usually 6 weeks, and tablets can work as well as IV in many.
- **Back pain with fever or bacteremia:** MRI of the spine for discitis and epidural abscess.
! Treating red legs on both sides as cellulitis again and again.
A: Why add clindamycin in streptococcal necrotising infection? || It stops toxin production and works even when bacteria are dense and dividing slowly. Linezolid is an alternative.
Q: A man has leg pain far worse than the mild redness. Pulse 130, BP 88/50. CT is unclear. What next?
+ Immediate surgical exploration with broad antibiotics
x MRI in the morning
x Oral cephalexin
x Mark the edge and review tomorrow
= Diagnosis is made in theatre. Each hour of delay raises mortality.

# sti | Sexually transmitted infections | 256 | cdcsti
> Test for all when you find one, treat partners, and offer HIV prevention.
| Infection | Clue | Treatment |
| Gonorrhea | Pus | Ceftriaxone 500 mg IM once |
| Chlamydia | Often silent | Doxycycline 100 mg twice daily for 7 days |
| Syphilis, early | Painless ulcer, or rash on palms | Benzathine penicillin 2.4 million units once |
| Syphilis, late or unknown | Positive blood test | Same dose weekly for 3 weeks |
| Neurosyphilis, eye or ear | Vision, hearing, nerve signs | IV penicillin 10 to 14 days |
| Herpes | Painful blisters | Valacyclovir |
| Trichomonas | Itch, discharge | Metronidazole. Seven days for women |
## Pelvic inflammatory disease
- Low pain with cervical, uterine or adnexal tenderness. Treat on suspicion: ceftriaxone, doxycycline and metronidazole for 14 days.
- Do a pregnancy test in everyone with pelvic pain.
## Prevention
- HIV pre-exposure drugs, HPV and hepatitis B vaccines, and doxycycline after exposure for selected people.
## Reading syphilis tests
- RPR or VDRL shows activity and should fall fourfold after treatment. Treponemal tests stay positive for life.
! Missing eye or ear syphilis. Ask every patient with syphilis about vision and hearing.
A: Fever and shivering hours after penicillin for syphilis. Is it an allergy? || Probably the Jarisch-Herxheimer reaction. It settles within a day with fluids and antipyretics.
Q: A man has a painless genital ulcer. RPR is negative. What should you do?
+ Treat for primary syphilis and repeat serology
x Reassure him
x Give acyclovir
x Biopsy in 3 months
= Early in primary disease blood tests can be negative. Do not let a treatable infection leave.

# meningitis | Meningitis and encephalitis | 262-265 | idsamen
> Blood cultures, dexamethasone and antibiotics now. Lumbar puncture as soon as it is safe. Never delay treatment for a scan.
## Who needs CT before lumbar puncture?
- Weak immunity, known brain disease, new seizure, papilledema, reduced consciousness or focal signs.
## Empiric treatment
~ Dexamethasone 10 mg IV | Before or with the first antibiotic, every 6 hours for 4 days if pneumococcus.
~ Vancomycin plus ceftriaxone 2 g every 12 hours | For most adults.
~ Add ampicillin | Age over 50, pregnancy, alcohol use or weak immunity, for Listeria.
~ Add acyclovir 10 mg/kg every 8 hours | If confusion, seizures or focal signs suggest encephalitis.
- After surgery or with a shunt: vancomycin plus cefepime or meropenem.
## Reading the fluid
| | Cells | Main cell | Glucose | Protein |
| Bacterial | Above 1,000 | Neutrophils | Low | High |
| Viral | Below 500 | Lymphocytes | Normal | Slightly high |
| TB or fungal | 100 to 500 | Lymphocytes | Low | High |
## Encephalitis
- Fever with change in behaviour, speech or seizures. **HSV** affects the temporal lobe. Send PCR and repeat it if early and negative.
- Young woman with psychiatric change and movements: think anti-NMDA receptor encephalitis.
## Contacts
- Meningococcus: droplet precautions for 24 hours of treatment. Contacts take ciprofloxacin, rifampin or ceftriaxone.
! Waiting for CT and lumbar puncture before antibiotics. Cultures of blood still give the organism in many cases.
A: How useful are neck stiffness and Kernig sign? || Poor when absent. Around 95% of patients have at least two of headache, fever, stiff neck and altered mental state.
Q: A 68-year-old has fever, headache and confusion. Which first-hour combination is best?
+ Dexamethasone, vancomycin, ceftriaxone, ampicillin and acyclovir
x Ceftriaxone alone after CT
x Vancomycin and gentamicin
x Acyclovir alone until PCR returns
= Age needs Listeria cover. Confusion could be encephalitis, so add acyclovir until PCR is negative.

# endocarditis | Bacteremia and endocarditis | 266-269 | duke23,poet
> Staph aureus in blood is never a contaminant. It needs an infectious disease consult, repeat cultures, an echo and a source.
## Staph aureus bacteremia bundle
~ Repeat cultures | Every 24 to 48 hours until clear.
~ Right drug | Cefazolin or oxacillin for MSSA. Vancomycin or daptomycin for MRSA.
~ Echo | TEE if there is a device, prosthetic valve, long bacteremia or community onset.
~ Source | Remove lines. Image the spine or joints if painful.
~ Length | At least 14 days from first negative culture if uncomplicated. Otherwise 4 to 6 weeks.
## Suspect endocarditis
- Fever with new murmur, emboli, heart failure or drug injection. Take **three sets of cultures** before antibiotics if stable.
- **Major Duke criteria:** typical organisms in repeated cultures, and imaging (echo, CT or PET) showing infection.
- **Minor:** risk factor, fever 38°C, emboli, immune signs, other microbiology.
## Which organism?
- Staph aureus: fast and destructive. Viridans strep: slow, after dental sources. Enterococcus: older men, urine or gut. **Strep gallolyticus: look for colon cancer.** Negative cultures: earlier antibiotics, Bartonella, Coxiella, HACEK.
## Call surgery for
- Heart failure from the valve, abscess or **new AV block**, fungus or resistant organism, infection despite 5 to 7 days of treatment, large mobile vegetations with emboli.
- Do a daily ECG in aortic valve infection. A longer PR suggests an abscess.
! Dismissing one bottle of Staph aureus. One bottle of coagulase-negative staph may be contamination. Staph aureus is not.
A: Can endocarditis be finished with tablets? || Selected stable left-sided cases can switch after at least 10 days IV, based on the POET trial. Do it with an expert team and a clear oral plan.
Q: Aortic valve endocarditis on day 4. PR interval has risen from 160 to 260 ms. What do you suspect?
+ Perivalvular abscess
x Beta-lactam side effect
x Pericarditis
x Normal variation
= Infection has spread to the conduction tissue. Get a TEE and call surgery.
Q: Which patient with bacteremia most needs a colonoscopy?
+ Streptococcus gallolyticus
x MSSA from a line
x E. coli from the kidney
x Pneumococcus from pneumonia
= It is strongly linked with colon tumors, also when there are no symptoms.

# tb | Tuberculosis | 270-272 | tbats
> If you think of pulmonary TB, isolate the patient before you test.
## Suspect
- Cough over 2 to 3 weeks, night sweats, weight loss, blood in sputum. Upper lobe or cavity, but any pattern with HIV.
- Three sputum samples for smear and culture, and at least one **nucleic acid test**.
- A negative skin or blood test does **not** exclude active disease.
## Treat active disease
- **Two months** of rifampin, isoniazid, pyrazinamide and ethambutol, then **four months** of rifampin and isoniazid.
- A 4-month regimen with rifapentine and moxifloxacin suits some. Drug-resistant disease now has a 6-month oral regimen.
| Drug | Watch for |
| Rifampin | Orange fluids, many interactions |
| Isoniazid | Liver, nerves. Give vitamin B6 |
| Pyrazinamide | Liver, uric acid |
| Ethambutol | Colour vision |
- TB meningitis and pericarditis: consider steroids.
- HIV: start antiretrovirals within 2 to 8 weeks. Wait longer in meningitis.
## Latent infection
- Exclude active disease first. Best options: rifampin 4 months, isoniazid with rifampin 3 months, or weekly isoniazid with rifapentine for 12 weeks.
- Skin test limits: 5 mm for HIV, contacts, immune suppression. 10 mm for other risks. 15 mm for no risk.
! Giving a fluoroquinolone for pneumonia that might be TB. It improves briefly and hides the diagnosis.
A: When can you stop isolation in hospital? || When another diagnosis is found, or tests are repeatedly negative, or a confirmed case has effective treatment, clinical improvement and local criteria are met.
Q: Positive IGRA, normal chest film, no symptoms, about to start infliximab. What do you do?
+ Treat latent TB, ideally for a month before the biologic
x Start four-drug treatment
x Ignore the test
x Start infliximab and repeat in a year
= TNF holds granulomas together. Blocking it can release latent infection.

# hiv | HIV | 273-277 | iashiv
> Everyone with HIV should start treatment, ideally within a week. The CD4 count tells you which infections to fear.
## Diagnosis
- Fourth-generation antigen and antibody test. In suspected **acute infection**, send a viral load too. Think of it with fever, rash, sore throat and nodes.
## Treatment
- Usually an integrase inhibitor with two NRTIs: bictegravir, tenofovir alafenamide and emtricitabine, or dolutegravir combinations.
- Delay a few weeks for cryptococcal or TB meningitis, because of immune reconstitution.
- Undetectable means it is not passed on through sex.
- Never stop drugs on admission without advice. Check interactions with antacids, rifampin and steroids.
| CD4 | Think of | Prevent with |
| Any | Pneumococcus, TB, zoster | Vaccines, test for TB |
| Below 200 | **Pneumocystis** | Trimethoprim-sulfamethoxazole |
| Below 100 | Toxoplasma, Cryptococcus | Same drug if Toxoplasma IgG positive |
| Below 50 | CMV, MAC | MAC prevention not needed if treatment starts |
## Pneumocystis pneumonia
- Slow breathlessness, dry cough, falls in oxygen on walking, high LDH, ground glass on CT.
- Trimethoprim-sulfamethoxazole for 21 days. **Add prednisone** if PaO₂ is below 70 or A-a gradient is 35 or more.
## Brain
- Ring lesions: toxoplasmosis or lymphoma. Headache with high pressure: cryptococcal meningitis. Treat with amphotericin and flucytosine and **repeat lumbar punctures**.
## Exposure at work
- Start post-exposure drugs within hours, no later than 72 hours, for 28 days.
! Assuming HIV itself explains fever. Keep looking, and expect more than one infection at low CD4.
A: Why does a patient get worse two weeks after starting HIV drugs? || Immune reconstitution syndrome. Recovering cells attack an infection that was present. Treat the infection, usually continue the HIV drugs, and consider steroids.
Q: CD4 count 80, breathless for 3 weeks, PaO₂ 58, ground glass on CT. What is the treatment?
+ Trimethoprim-sulfamethoxazole plus prednisone
x Trimethoprim-sulfamethoxazole alone
x Azithromycin
x Fluconazole
= Steroids lower respiratory failure and death when PaO₂ is below 70.

# fungal | Fungal infection and the weak immune system | 252-254 | idsacandida
> Name the immune defect and you can predict the organism. Candida in blood is always real.
| Defect | Typical organisms |
| Low neutrophils | Pseudomonas, Candida, Aspergillus |
| T cells (transplant, steroids, HIV) | Pneumocystis, CMV, Cryptococcus, Nocardia, Listeria |
| Low antibodies (myeloma, CLL, rituximab) | Pneumococcus, Haemophilus, Giardia, hepatitis B |
| No spleen | Pneumococcus, meningococcus, Capnocytophaga |
- Prednisone 20 mg or more for over 4 weeks, with another risk: consider Pneumocystis prevention.
## Candidemia
- Start an **echinocandin**. Remove central lines, do an **eye exam**, repeat cultures daily, treat 14 days after clearance.
- Candida in sputum is nearly always colonisation.
## Aspergillus
- Nodule with a halo in neutropenia. Galactomannan in blood or lavage. Voriconazole or isavuconazole.
## Mucormycosis
- Diabetic ketoacidosis or neutropenia with facial pain, black tissue or eye signs. **Surgery plus amphotericin** today. Voriconazole does not work.
## Regional
- Histoplasma: river valleys, bats. Blastomyces: skin and lung. Coccidioides: deserts. Cryptococcus: pigeons, brain.
! Treating no-spleen patients with fever at home. Give ceftriaxone at once and send to hospital.
A: Serum beta-D-glucan is high. What does it miss? || It is negative in Mucor and Cryptococcus. It rises in Candida, Aspergillus and Pneumocystis, but also with dialysis, IVIG and some gauze.
Q: Yeast grows in one blood culture from a patient with a central line. What do you do?
+ Start micafungin, remove the line, arrange eye exam
x Repeat and wait
x Call it contamination
x Start oral nystatin
= Untreated candidemia has mortality around 40%. Early treatment and source control both matter.

# fever | Fever, ticks and travel | 278-284 | malariacdc
> Fever after travel to a malaria area is malaria until three smears are negative. Ask about travel in every fever.
## Returned traveller
| Clue | Think of |
| Any fever, tropics | **Malaria**. Smear today |
| Severe body pain, low platelets, rash | Dengue. Avoid NSAIDs |
| Constant fever, slow pulse, belly pain | Typhoid |
| Fresh water, high eosinophils | Schistosomiasis |
| Contact with camels, or Arabian Peninsula | MERS. Isolate |
| Unpasteurised milk, back or joint pain | **Brucellosis**. Doxycycline with rifampin or an aminoglycoside |
- **Severe malaria:** confusion, over 5% parasites, acidosis, kidney injury. **IV artesunate**.
- P. vivax and ovale: add primaquine or tafenoquine after G6PD testing.
## Tick-borne
- **Lyme:** target rash is enough to treat with doxycycline. Later: facial palsy, heart block, knee arthritis.
- **Rocky Mountain spotted fever:** fever and headache, then rash on wrists and ankles. **Doxycycline at once at any age.**
- **Anaplasma and Ehrlichia:** low white cells and platelets, raised liver enzymes. Doxycycline.
- **Babesia:** hemolysis. Atovaquone and azithromycin.
## Fever of unknown origin
- Over 38.3°C for 3 weeks without a cause. Think infection, cancer, inflammation and drugs.
- Repeat history and exam, HIV, TB tests, cultures, ferritin, CT, then PET-CT. Avoid blind antibiotics and steroids.
- **Age over 50:** think giant cell arteritis.
- **Very high ferritin** with low counts and big spleen: HLH. Call hematology.
! Accepting one negative malaria smear. Repeat every 12 to 24 hours for three.
A: How do you recognise drug fever? || The patient looks better than the chart, may have rash or eosinophils, and settles within about 72 hours of stopping the drug. Beta-lactams, sulfa drugs and phenytoin are common.
Q: Back from Sudan 10 days ago: fever, confusion, creatinine 3.1, 8% parasites. Which treatment?
+ IV artesunate
x Oral chloroquine
x Ceftriaxone and wait
x Primaquine alone
= Severe falciparum malaria. Artesunate lowers mortality compared with quinine.
`);
