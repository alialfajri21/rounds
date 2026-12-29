Rounds.chapter({ id: "cardiology", name: "Cardiology", model: "heart", intro: "Read the ECG, find the dangerous chest pain, and know why the heart is failing." }, String.raw`
# ecg | Reading an ECG | 14-16 | ecgstd
> Read every ECG in the same order, every time: rate, rhythm, axis, intervals, then shape. Always compare it with an old one.
## A routine that does not miss things
~ Rate | Divide 300 by the number of large squares between R waves. If irregular, count QRS complexes in 10 seconds and multiply by 6.
~ Rhythm | Is there a P before every QRS, and a QRS after every P? Is it regular?
~ Axis | Upright in I and II is normal. Up in I and down in II is left axis. Down in I and up in aVF is right axis.
~ Intervals | PR 120 to 200 ms. QRS under 120 ms. QTc under about 450 ms in men and 460 ms in women.
~ Shape | Look for Q waves, ST change, T waves and voltage, one territory at a time.
@ecg sinus
## Bundle branch blocks
- **Right:** QRS 120 ms or more, rSR′ in V1, wide S in I and V6.
- **Left:** QRS 120 ms or more, broad R in I and V6 with no septal Q, deep S in V1. ST and T normally point the opposite way to the QRS.
## Causes worth memorising
| Finding | Think of |
| Long QT | Low potassium, magnesium or calcium, macrolides, fluoroquinolones, antipsychotics, ondansetron, methadone |
| Low voltage | Pericardial effusion, obesity, COPD, amyloid |
| Tall R in V1 | Right heart strain, posterior infarct, RBBB, WPW |
| Diffuse T inversion | Ischemia, raised intracranial pressure, stress cardiomyopathy |
@ecg longqt
! Trusting the machine's reading. It often misses atrial flutter, posterior infarction and a long QT.
A: The computer says sinus tachycardia at exactly 150. What do you worry about? || Atrial flutter with 2:1 block. Look for flutter waves in II, III, aVF and V1. Vagal manoeuvres or adenosine can slow the AV node and reveal them.
A: Why does low calcium lengthen the QT while high potassium does not? || Low calcium prolongs the plateau of the action potential, so the ST segment is long. High potassium speeds repolarisation, which gives a narrow peaked T.
Q: A patient on methadone and ondansetron has a QTc of 520 ms and frequent ectopic beats. What is the best first step?
+ Stop the QT-prolonging drugs, correct potassium and give magnesium
x Start amiodarone
x Give haloperidol for agitation
x Repeat the ECG next week
= Above 500 ms the risk of torsades rises sharply. Remove the cause, raise potassium above 4 and magnesium above 2, and monitor. Amiodarone and haloperidol both lengthen the QT further.
Q: Which pattern best fits left bundle branch block?
+ Broad R in V6, deep S in V1, no septal Q in V6
x rSR′ in V1 with wide S in V6
x Short PR with a delta wave
x Peaked T waves with absent P waves
= In LBBB the septum is activated from right to left, so the small septal Q in lateral leads disappears.

# chest-pain | Chest pain | 17-19 | chestpain
> Rule out the killers first: acute coronary syndrome, aortic dissection, pulmonary embolism, tension pneumothorax, tamponade and esophageal rupture.
## First ten minutes
~ Look and measure | Vital signs, both arm pressures, oxygen level, IV access, monitor.
~ ECG within 10 minutes | Repeat it if pain continues or changes.
~ Focused exam | Neck veins, murmurs, air entry, leg swelling, unequal pulses.
~ Chest film and troponin | Repeat troponin at 1 to 2 hours with a high-sensitivity test, or 3 to 6 hours with an older one.
## Clues in the story
| Cause | Typical clue |
| Coronary | Pressure with effort, spreads to arm or jaw, sweating |
| Dissection | Sudden, tearing, worst at the start, new neurological sign |
| Pulmonary embolism | Sudden breathlessness, pleuritic, risk for clots |
| Pericarditis | Sharp, worse lying flat, better leaning forward |
| Esophageal rupture | After vomiting, with neck or chest crepitus |
| Chest wall | Reproduced by pressing, but this does not exclude coronary disease |
## What a normal test does not mean
- A single normal ECG does not rule out infarction.
- Relief with nitroglycerin or antacid does not tell you the cause.
- Women, older adults and people with diabetes more often have nausea, breathlessness or fatigue as the main symptom.
! Giving heparin for suspected ACS before thinking about dissection. Check pulses, both arm pressures and the mediastinum.
A: What makes chest pain more likely to be cardiac? || Radiation to one or both arms, brought on by effort, sweating, vomiting, and similarity to a previous infarct. Pain that is sharp, positional, pleuritic or reproduced by touch makes it less likely, but never zero.
Q: A 58-year-old has sudden tearing chest pain. BP is 190/100 in the right arm and 150/85 in the left. ECG shows inferior ST elevation. What next?
+ Urgent CT angiography of the aorta before antithrombotics
x Fibrinolysis
x Aspirin, ticagrelor and heparin, then angiography tomorrow
x Discharge after two normal troponins
= A type A dissection can shear the right coronary artery and mimic an inferior STEMI. Lysis could be fatal.

# acs | Acute coronary syndromes | 23-31 | acs25,ucdmi
> Decide in minutes whether the artery is shut. ST elevation or its equivalent goes to the cath lab now. Everything else is sorted by risk.
## Three diagnoses, one process
| | Artery | ECG | Troponin |
| Unstable angina | Partly blocked | ST depression, T inversion or normal | Normal |
| NSTEMI | Partly blocked | ST depression, T inversion or normal | Raised |
| STEMI | Fully blocked | ST elevation | Raised |
@ecg stemi
@plate p406_Image0
## Match leads to artery
| Wall | Leads | Usual artery |
| Anterior and septal | V1 to V4 | Left anterior descending |
| Lateral | I, aVL, V5, V6 | Circumflex |
| Inferior | II, III, aVF | Right coronary in about 85% |
| Right ventricle | V4R | Proximal right coronary |
| Posterior | ST depression V1 to V3, elevation V7 to V9 | Right coronary or circumflex |
## Treatment for everyone
- **Aspirin** 162 to 325 mg chewed, then 81 mg daily.
- **A second antiplatelet.** Ticagrelor or prasugrel is preferred over clopidogrel when PCI is planned. Avoid prasugrel after any stroke or TIA.
- **An anticoagulant**, such as unfractionated heparin 60 U/kg bolus (maximum 4,000) then 12 U/kg/h (maximum 1,000 at first).
- **High-intensity statin**, such as atorvastatin 80 mg.
- **Nitroglycerin** for pain or high pressure. **Beta-blocker** by mouth if there is no failure, shock or block.
- **Oxygen** only if saturation is below 90%.
## Timing
~ STEMI | Primary PCI within 90 minutes of first medical contact, or 120 if transferred. If that is impossible, fibrinolysis within 30 minutes of arrival.
~ Unstable NSTE-ACS | Ongoing pain, shock, failure or electrical instability means angiography within 2 hours.
~ High risk | GRACE above 140, rising troponin or changing ST means within 24 hours.
~ Lower risk | Within 48 to 72 hours, or test first.
## Days that follow
- Heart block and right ventricular infarction come with inferior infarcts.
- Papillary muscle rupture, septal rupture and free wall rupture come mostly within the first week. A new murmur with shock needs an urgent echo.
- Dual antiplatelet therapy traditionally lasts 12 months. Newer strategies shorten aspirin in people who bleed easily.
! Giving nitroglycerin in an inferior infarct without checking V4R. A failing right ventricle needs preload, and the pressure can collapse. Also ask about sildenafil and similar drugs.
A: Why avoid an early IV beta-blocker in a patient with crackles and a heart rate of 115? || They may be using that heart rate to maintain output. In large trials, early high-dose beta-blockade reduced arrhythmia and reinfarction but increased cardiogenic shock.
A: Your patient has an NSTEMI on paper but ongoing pain despite treatment. What do you do? || Treat like an occluded artery. Repeat the ECG with posterior leads and call cardiology for immediate angiography.
Q: A patient with inferior STEMI becomes hypotensive after sublingual nitroglycerin. Lungs are clear and neck veins are full. What is the best next step?
+ IV fluid bolus, and record V4R while arranging reperfusion
x Furosemide 80 mg IV
x Another nitroglycerin
x IV metoprolol
= This is right ventricular infarction. It depends on preload. Give cautious fluid, then an inotrope if needed, and open the artery.
Q: ST depression in V1 to V3 with tall R waves and chest pain. Which test helps most right now?
+ Posterior leads V7 to V9
x D-dimer
x Exercise stress test
x Repeat ECG in 24 hours
= This may be a posterior infarct, which is treated as a STEMI. Elevation of 0.5 mm or more in V7 to V9 supports it.

# stable-cad | Stress tests and stable coronary disease | 19-23 | ccd23
> Test when the answer will change treatment. In stable disease, medicines prevent death and infarction, and stents mainly relieve symptoms.
## Choosing a test
- **CT coronary angiography** is good at excluding disease in people with low to intermediate risk.
- **Exercise ECG** needs a readable baseline ECG and the ability to walk.
- **Stress echo, nuclear or MRI** show where ischemia is and how the heart pumps. Use drug stress if the patient cannot exercise.
- **Avoid** adenosine-type agents in active wheeze. Avoid dobutamine in serious arrhythmia or severe outflow obstruction.
## Treatment that works
- Statin, blood pressure control, no smoking, activity and diabetes care.
- Low-dose aspirin in established disease.
- SGLT2 inhibitor or GLP-1 receptor agonist in type 2 diabetes with vascular disease.
- For angina: beta-blocker, calcium channel blocker, long-acting nitrate, then ranolazine.
## When to open or bypass arteries
- Symptoms that limit life despite medicine.
- Left main disease.
- Multivessel disease with diabetes or a weak ventricle, where **bypass** usually beats stents.
! Calling a non-limiting stress test "negative" when the patient never reached 85% of predicted heart rate. That test is non-diagnostic.
A: What is the danger of stopping dual antiplatelet therapy three weeks after a stent? || Stent thrombosis, which often presents as a large infarct. Never stop either drug early without speaking to cardiology.
Q: A man with diabetes, three-vessel disease and an ejection fraction of 35% can have either procedure. Which has the best long-term evidence?
+ Coronary bypass surgery
x PCI to all vessels
x PCI to the worst vessel only
x No treatment beyond nitrates
= Bypass lowers death and infarction in diabetes with multivessel disease, and lowers mortality over ten years in ischemic cardiomyopathy.

# hemodynamics | Shock profiles and the right heart catheter | 32-35 | shockscai
> Pressure is flow times resistance. In any shock, ask which one failed.
@diagram shock
## The numbers
| Shock | Right atrium | Wedge | Output | Resistance |
| Hypovolemic | Low | Low | Low | High |
| Cardiogenic (left) | Normal or high | High | Low | High |
| Right ventricular infarct or massive PE | High | Normal or low | Low | High |
| Tamponade | High | High | Low | High |
| Distributive | Variable | Variable | Usually high | Low |
## Useful targets
- Mean arterial pressure above 60 to 65 mmHg.
- Cardiac index above 2.2 L/min/m².
- Wedge about 14 to 18 mmHg in acute infarction, and 14 or less in decompensated failure.
## At the bedside
- Cold hands, narrow pulse pressure and low urine output suggest low output.
- Full neck veins with clear lungs suggest the right heart, tamponade or PE.
- A point-of-care echo answers most questions faster than a catheter.
! Reading a wedge pressure as filling volume. High PEEP, mitral stenosis and stiff ventricles raise it without extra volume.
A: Right atrial, right ventricular diastolic and wedge pressures are all 20. What is it? || Equal diastolic pressures suggest tamponade. Constriction can do the same. Get an echo now.
Q: Hypotension, right atrial pressure 18, wedge 8, cardiac index 1.7. Which cause fits best?
+ Massive pulmonary embolism
x Septic shock
x Hemorrhage
x Acute mitral regurgitation
= High right-sided pressure with a normal wedge puts the problem at the right ventricle or lungs. Hemorrhage lowers both, and mitral regurgitation raises the wedge.

# heart-failure | Heart failure | 35-40 | hf22,dapahf
> At every bedside ask two questions: is the patient wet, and is the patient cold? The answers choose the treatment.
## Sort by ejection fraction
- **Reduced:** 40% or below. **Mildly reduced:** 41 to 49%. **Preserved:** 50% or above.
## Wet or dry, warm or cold
| | Dry | Wet |
| Warm | Stable. Improve long-term drugs | **Diurese** |
| Cold | Low output. Review drugs, consider cautious fluid | Diurese, then vasodilator or inotrope. Call cardiology |
- **Wet:** raised neck veins, orthopnea, third heart sound, edema. Lungs can be clear in chronic failure.
- **Cold:** cool limbs, narrow pulse pressure, confusion, rising creatinine or lactate.
@plate p387_Image0
## Treating an acute flare
~ Sit up and give oxygen if low | Use non-invasive ventilation for severe pulmonary edema.
~ Loop diuretic IV | Give 1 to 2.5 times the total home oral dose. Check urine output within hours and double the dose if it is poor.
~ Nitrates | Useful when blood pressure is high.
~ Find the trigger | Missed drugs, salt, ischemia, AF, infection, anemia, thyroid, NSAIDs, kidney failure.
~ Keep home beta-blocker | Unless there is low output or shock. Do not start one during decompensation.
## Four drug groups for reduced ejection fraction
- **ARNI**, or an ACE inhibitor or ARB. Leave 36 hours between an ACE inhibitor and ARNI.
- **Beta-blocker:** carvedilol, bisoprolol or long-acting metoprolol.
- **Mineralocorticoid antagonist:** avoid starting if potassium is 5 or more or GFR is below 30.
- **SGLT2 inhibitor:** also helps when ejection fraction is preserved.
- Start all four early at low dose. Then consider IV iron, a defibrillator if ejection fraction stays 35% or below, and resynchronisation for wide LBBB.
! Stopping diuretics because creatinine rose a little while the patient is still congested. High venous pressure itself harms the kidney.
A: BNP is 90 in an obese patient who looks congested. Does that exclude heart failure? || No. Obesity lowers BNP. Age, kidney disease and AF raise it. Trust the neck veins and the echo.
A: How do you know diuresis is working? || Urine output within 2 to 6 hours, falling weight, easier breathing and lower neck veins. A urine sodium above 50 to 70 two hours after the dose also predicts a good response.
Q: A patient on oral furosemide 40 mg twice daily is admitted wet and warm. Which starting dose fits best?
+ Furosemide 80 to 200 mg IV per day in divided doses
x Furosemide 20 mg by mouth
x Dobutamine infusion
x IV metoprolol
= Total daily oral dose is 80 mg, so 1 to 2.5 times that is 80 to 200 mg IV. Gut absorption is poor when the bowel is swollen.
Q: Which drug lowers heart failure admissions across the full range of ejection fraction?
+ SGLT2 inhibitor
x Digoxin
x Ivabradine
x Diltiazem
= SGLT2 inhibitors help in reduced and preserved ejection fraction. Diltiazem can harm in reduced ejection fraction.

# cardiomyopathy | Cardiomyopathies | 40-43 | hcm24,amyloid23
> Dilated hearts are weak, hypertrophic hearts are obstructed, and restrictive hearts are stiff. The echo names the type and the history finds the cause.
## Dilated
- Causes: genes, viruses, alcohol, chemotherapy, pregnancy, fast rhythms, iron and stress.
- Rule out coronary disease. Test iron, thyroid and HIV. MRI helps find inflammation or scar.
## Hypertrophic
- Often inherited. Ask about fainting on effort and sudden death in relatives.
- The murmur gets **louder** when the ventricle is smaller, as with standing or straining, and softer with squatting.
- Treat obstruction with a beta-blocker or verapamil. Mavacamten and septal procedures are later options. Avoid dehydration and strong vasodilators.
- Consider a defibrillator after arrest, unexplained syncope, very thick walls, or a strong family history.
## Restrictive
- Amyloid, sarcoid, iron and radiation.
- **Clue for amyloid:** thick walls on echo with low or normal voltage on ECG, carpal tunnel syndrome, and intolerance of usual heart failure drugs.
- First send light chains with serum and urine immunofixation. If negative, a bone tracer scan can confirm transthyretin amyloid.
! Giving nitrates or heavy diuresis to a breathless patient with outflow obstruction. An emptier ventricle obstructs more.
A: Why does squatting soften the murmur of hypertrophic cardiomyopathy? || It raises venous return and afterload, so the ventricle is larger and the outflow tract is wider. In aortic stenosis, more flow makes the murmur louder.
Q: A 72-year-old has thick ventricular walls, low ECG voltage and bilateral carpal tunnel surgery. What must you check first?
+ Serum free light chains with serum and urine immunofixation
x Coronary calcium score
x Genetic test for sarcomere mutations
x Repeat echo in one year
= AL amyloid is urgent because it needs chemotherapy. Exclude a clone before using a bone scan to diagnose transthyretin disease.

# valves | Valve disease | 44-53 | vhd20
> Severe valve disease with symptoms usually needs a procedure, not more pills. Find the symptoms.
@diagram murmurs
## Four lesions to know
| Valve | Sound | Consequence | Usual fix |
| Aortic stenosis | Harsh systolic, slow carotid upstroke, soft S2 | Angina, syncope, heart failure | TAVR or surgery once symptomatic or EF below 50% |
| Aortic regurgitation | Early diastolic, wide pulse pressure | Dilated left ventricle | Surgery if symptoms, EF 55% or below, or large ventricle |
| Mitral regurgitation | Pansystolic to axilla, S3 | Volume overload, AF | Repair if primary and severe. Treat heart failure first if secondary |
| Mitral stenosis | Opening snap, diastolic rumble | AF, pulmonary edema, stroke | Balloon if suitable, warfarin for AF |
## Severe aortic stenosis in numbers
- Peak velocity 4 m/s or more, mean gradient 40 mmHg or more, valve area 1 cm² or less.
- Average survival after symptoms is short: roughly 5 years with angina, 3 with syncope and 2 with heart failure.
## Prosthetic valves
- Mechanical valves need **warfarin**. DOACs are contraindicated.
- New breathlessness, stroke, hemolysis or muffled clicks: think thrombosis and image urgently.
- Give dental prophylaxis for prosthetic valves and previous endocarditis.
! Assuming a soft murmur means mild aortic stenosis. When output falls, the murmur fades. Feel the carotid and listen for S2.
A: Why is an intra-aortic balloon pump harmful in severe aortic regurgitation? || It inflates in diastole and pushes more blood back through the leaking valve.
Q: An 80-year-old has exertional syncope, a late-peaking systolic murmur and a soft S2. Valve area is 0.7 cm². What improves survival?
+ Aortic valve replacement
x High-dose statin
x Long-acting nitrate
x Annual echo follow-up
= Symptomatic severe aortic stenosis needs replacement. No medicine slows it reliably, and nitrates can cause collapse.
Q: Which patient must take warfarin rather than a DOAC?
+ AF with a mechanical mitral valve
x AF with treated hypertension
x AF with mild mitral regurgitation
x AF with an old bioprosthetic aortic valve
= Dabigatran caused more clots and bleeding with mechanical valves. Moderate to severe rheumatic mitral stenosis also needs warfarin.

# pericardium | Pericarditis and tamponade | 54-58 | peri25
> Pericarditis hurts but rarely kills. Tamponade can kill in minutes and is a bedside diagnosis.
## Acute pericarditis: two of four
- Sharp pain that eases on sitting forward, a rub, widespread ST elevation or PR depression, new effusion.
@ecg pericarditis
- **Treat** with an NSAID or aspirin for 1 to 2 weeks plus **colchicine** for 3 months. Colchicine halves recurrence.
- Avoid steroids first line, because they increase relapse. IL-1 blockers help frequent relapses.
- Raised troponin means the muscle is involved too.
## Tamponade
- Low pressure, raised neck veins, quiet heart sounds, fast pulse.
- **Pulsus paradoxus:** systolic pressure falls more than 10 mmHg on normal inspiration.
- ECG may show low voltage or alternating QRS height. Echo shows right-sided chambers collapsing in diastole.
~ Call for drainage | Pericardiocentesis, or surgery if blood, trauma or dissection.
~ Give fluid | Boluses support filling while you wait.
~ Avoid | Diuretics, vasodilators and positive pressure ventilation if possible.
## Constriction
- Years after surgery, radiation or TB. Raised neck veins that rise on inspiration, ascites, and a knock. The ventricles are normal but trapped.
! Waiting for a huge heart on chest film. A small effusion that forms fast can cause tamponade.
A: How do you separate pericarditis from STEMI on ECG? || Pericarditis is widespread, concave, has PR depression and no reciprocal ST depression except in aVR and V1. STEMI follows one artery, is often domed, and has reciprocal change.
Q: A patient with lung cancer is hypotensive with full neck veins and clear lungs. Systolic pressure drops 22 mmHg on inspiration. What helps while drainage is arranged?
+ IV fluid bolus
x IV furosemide
x Nitroglycerin infusion
x Immediate intubation
= Tamponade limits filling, so support preload. Diuretics and nitrates reduce it, and positive pressure can cause arrest.

# hypertension | Hypertension and hypertensive emergency | 59-61 | htn25
> A frightening number without organ damage is not an emergency. Organ damage is.
## Diagnosis and target
- Confirm with repeated, home or 24-hour readings. A general target is below 130/80 mmHg if tolerated.
## Choosing drugs
- Start with a thiazide-type diuretic, a long-acting calcium channel blocker, or an ACE inhibitor or ARB. Many people need two.
| Also has | Prefer |
| Kidney disease with albuminuria, or diabetes | ACE inhibitor or ARB |
| Heart failure with reduced EF | ARNI, beta-blocker, MRA |
| Coronary disease | Beta-blocker, ACE inhibitor |
| Pregnancy | Labetalol, nifedipine, methyldopa. Never an ACE inhibitor or ARB |
- Resistant to three drugs including a diuretic: check adherence, then **primary aldosteronism**, sleep apnea and kidney disease. Spironolactone is the usual fourth drug.
## Emergency
- Usually above 180/120 **with** stroke, encephalopathy, infarction, pulmonary edema, dissection, kidney injury or eclampsia.
~ Usual goal | Lower mean pressure by no more than 25% in the first hour, then toward 160/100 over 2 to 6 hours.
~ Dissection | Heart rate below 60 and systolic 100 to 120 within minutes. Beta-blocker first.
~ Ischemic stroke | Allow up to 220/120 unless giving thrombolysis.
~ Drugs | Labetalol, nicardipine or clevidipine. Nitroglycerin for pulmonary edema.
! Giving IV hydralazine to a well inpatient with a pressure of 190. Treat pain, anxiety, retention and missed tablets, then adjust oral drugs.
A: Why not normalise the pressure at once? || In chronic hypertension, brain, heart and kidney vessels have adapted. A sudden fall drops flow below what they can compensate for, causing stroke or infarction.
Q: A patient has BP 210/120, no symptoms, and normal exam, ECG and creatinine. What is best?
+ Restart or adjust oral drugs and arrange early follow-up
x Nitroprusside infusion in ICU
x IV hydralazine now
x Lower to 130/80 within an hour
= There is no acute organ damage. Rapid lowering brings risk without benefit.

# aorta | Aortic dissection and aneurysm | 62-64 | aorta22
> Sudden severe pain plus a pulse, pressure or neurological difference is dissection until imaging says otherwise.
## Dissection
- **Type A** involves the ascending aorta. It needs emergency surgery.
- **Type B** starts beyond the left subclavian. Treat with drugs unless there is rupture, poor organ flow, or continuing pain or growth.
~ Control rate first | IV esmolol or labetalol to a heart rate below 60.
~ Then pressure | Systolic 100 to 120 with nicardipine or nitroprusside if needed.
~ Treat pain | Opioids lower the drive.
~ Image | CT angiography. Use transesophageal echo if too unstable.
## Complications to look for
- Tamponade, aortic regurgitation, inferior STEMI, stroke, limb, bowel or kidney ischemia.
## Abdominal aneurysm
- Screen once with ultrasound in men aged 65 to 75 who have smoked.
- Repair at about 5.5 cm in men and 5.0 cm in women, or if growing fast or painful.
- Back pain, low pressure and a pulsatile mass is rupture. Call vascular surgery before the scan.
! Starting a vasodilator before a beta-blocker. Reflex tachycardia increases shear on the torn wall.
A: Can a normal chest film rule out dissection? || No. The mediastinum looks normal in a meaningful minority. If suspicion is real, image the aorta.
Q: CT shows a dissection starting past the left subclavian artery. Pain is controlled and all pulses are present. What is the treatment?
+ Beta-blocker and pressure control with close monitoring
x Emergency open surgery
x Heparin infusion
x Fibrinolysis
= Uncomplicated type B dissection is managed medically at first. Stenting is for complications, and increasingly considered later in selected patients.

# tachycardia | Fast rhythms | 65-69 | va17,acls25
> First ask if the patient is unstable. If so, shock. If stable, ask if the QRS is wide and if it is regular.
## Four boxes
| | Regular | Irregular |
| Narrow | Sinus, AVNRT, AVRT, flutter | AF, multifocal atrial tachycardia |
| Wide | **VT until proven otherwise**, SVT with aberrancy | AF with block or pre-excitation, polymorphic VT |
@ecg svt
@ecg vt
## Stable treatment
- **Regular narrow:** modified Valsalva, then adenosine 6 mg rapid IV push, then 12 mg.
- **Regular wide:** amiodarone or procainamide. Prepare to cardiovert.
- **Multifocal atrial tachycardia:** treat the lung disease and give magnesium.
- **Torsades:** magnesium 2 g IV, raise potassium, stop QT drugs, pace faster if it recurs.
@ecg torsades
## Clues for VT
- Previous infarct or weak heart, AV dissociation, fusion or capture beats, very wide QRS, all chest leads pointing the same way.
! Giving verapamil or diltiazem for a wide-complex rhythm. If it is VT the patient may arrest.
A: Your patient with VT is talking and has a good blood pressure. Does that make SVT more likely? || No. Stability does not tell them apart. History of infarction is the stronger clue.
Q: Irregular wide-complex tachycardia at 220 in a 24-year-old with a known delta wave. Which drug is safest if stable?
+ Procainamide
x Diltiazem
x Digoxin
x Adenosine
= This is AF conducted down an accessory pathway. Blocking the AV node can send more impulses down it and cause VF. Shock if unstable.
Q: A patient with an old infarct has a regular wide tachycardia at 170 and a pressure of 74/40 with confusion. What now?
+ Synchronised cardioversion
x Adenosine 6 mg
x Oral metoprolol
x Wait for troponin
= Unstable tachycardia with a pulse needs immediate synchronised shock.

# afib | Atrial fibrillation | 69-72 | af23,eastaf
> Three jobs, in order: is the patient stable, what is the stroke risk, and should we control rate or rhythm?
@ecg afib
## Look for the trigger
- Infection, surgery, alcohol, thyroid disease, pulmonary embolism, ischemia, heart failure, valve disease, sleep apnea.
- Send thyroid tests, electrolytes and an echo.
## Rate
- Aim for a resting rate below about 100 to 110 in hospital.
- **Beta-blocker** or **diltiazem**. Avoid diltiazem if ejection fraction is reduced.
- **Digoxin** or **amiodarone** if pressure is low or the heart is weak.
- In sepsis or bleeding, a fast rate is often the response. Treat the cause first.
## Rhythm
- Favoured early, within the first year, with symptoms, or with heart failure. Options are cardioversion, antiarrhythmic drugs and ablation.
- If AF has lasted over 48 hours or you do not know, give **3 weeks of anticoagulation or image the atrium first**, then at least 4 weeks afterwards.
## Stroke prevention
- Use CHA₂DS₂-VASc. Anticoagulate at 2 or more in men and 3 or more in women. Consider it at one point less.
- A DOAC is preferred over warfarin, except with a mechanical valve or moderate to severe mitral stenosis.
- Aspirin is not a substitute.
- After a stent: DOAC plus clopidogrel, with aspirin only for the first 1 to 4 weeks.
! Stopping anticoagulation because sinus rhythm returned. Stroke risk follows the patient's risk factors, not today's rhythm.
A: Which patients need anticoagulation whatever the score? || Mechanical valve, moderate to severe rheumatic mitral stenosis, and hypertrophic cardiomyopathy. Amyloid is usually added to this list.
Q: AF at 150 with pneumonia, BP 88/50, lactate 3.8. What comes first?
+ Treat sepsis with fluid, antibiotics and vasopressor if needed
x Diltiazem 20 mg IV
x Metoprolol 5 mg IV three times
x Ablation referral
= The rate is likely compensating for sepsis. Rate-slowing drugs can worsen shock. If AF itself seems to cause collapse, cardiovert.
Q: A 76-year-old woman with hypertension and new AF. What is the stroke plan?
+ Start a DOAC
x Aspirin 81 mg
x No treatment until a second episode
x Warfarin because she is over 75
= Age 75 or over gives 2, hypertension 1 and female sex 1. A score of 4 is a clear indication, and a DOAC is preferred.

# bradycardia | Slow rhythms and devices | 65-66, 76 | brady18
> Treat the patient, not the rate. Low pressure, confusion, chest pain or heart failure make a slow rhythm urgent.
## Name the block
@ecg avb1
@ecg wenckebach
@ecg mobitz2
@ecg chb
## Unstable patient
~ Atropine | 1 mg IV, repeat every 3 to 5 minutes to 3 mg. Often fails in Mobitz II and wide-complex block.
~ Pace | Transcutaneous pads now, with pain relief.
~ Infusion | Adrenaline or dopamine while arranging a transvenous wire.
## Reversible causes
- Beta-blockers, calcium channel blockers, digoxin, high potassium, inferior infarct, hypothyroidism, Lyme disease, hypothermia.
## Who gets a permanent device
- **Pacemaker:** symptomatic sinus node disease, Mobitz II, complete heart block.
- **Defibrillator:** survived VT or VF without a reversible cause, or ejection fraction 35% or below after at least 3 months of good treatment and 40 days after infarction.
- **Resynchronisation:** ejection fraction 35% or below with LBBB and QRS 150 ms or more.
! Missing high potassium as the cause of a slow, wide rhythm. If in doubt, give calcium.
A: What does BRASH stand for? || Bradycardia, renal failure, AV node blocker, shock and hyperkalemia. Each makes the others worse, so treat all of them together.
Q: Fixed PR interval with occasional dropped QRS complexes and a wide QRS. What should you do?
+ Put pacing pads on and call cardiology
x Reassure, because it is benign
x Give digoxin
x Arrange a routine clinic visit
= This is Mobitz II. The disease is below the AV node and can progress suddenly to complete block.

# syncope | Syncope | 73-75 | sync17
> True syncope is brief, sudden and followed by quick full recovery. The history, exam and ECG find most causes.
## Three groups
- **Reflex:** warmth, nausea, sweating, standing, pain, coughing or urination. Usually benign.
- **Orthostatic:** a systolic fall of 20 or diastolic fall of 10 within 3 minutes of standing. Think drugs, bleeding and autonomic disease.
- **Cardiac:** during exercise, lying down, no warning, known heart disease or a family history of sudden death. Dangerous.
## Everyone gets
- Story from a witness, lying and standing pressures, cardiac exam, ECG.
- Add tests only if they are pointed to: echo for a murmur, troponin for chest pain, imaging for injury or neurological signs.
## ECG findings that keep patients in hospital
- High-grade AV block, long QT, pre-excitation, Brugada pattern, Q waves, new bundle branch block, VT.
- Match monitor length to frequency: daily events need 24 to 48 hours, monthly events need an implanted loop recorder.
! Ordering head CT and carotid ultrasound for everyone. Without neurological signs they almost never explain syncope.
A: How do you tell syncope from seizure? || Lateral tongue biting, a long period of confusion, head turning and blue colour favour seizure. Brief jerks can happen in either. Pallor, sweating and rapid recovery favour syncope.
Q: A 19-year-old collapses while sprinting. His uncle died suddenly at 30. ECG shows deep lateral T inversion. What is the plan?
+ Stop sport, admit or arrange urgent echo and cardiology review
x Reassure as vasovagal
x Order an EEG first
x Advise more salt and water
= Syncope during effort with a family history suggests hypertrophic cardiomyopathy or a channel disorder.

# periop | Heart risk before surgery, and leg arteries | 77-80 | periop24,pad24
> Do not order a test unless its result changes the plan. If the patient climbs two flights of stairs without symptoms, most surgery can go ahead.
## Before noncardiac surgery
~ Emergency? | Go to theatre with monitoring.
~ Active heart problem? | Acute coronary syndrome, decompensated failure, serious arrhythmia or severe valve disease comes first.
~ Low-risk operation? | Go ahead.
~ Function 4 METs or more? | Go ahead.
~ Poor function and higher risk? | Consider BNP or stress testing only if you would act on it.
## Drugs around surgery
- **Continue** beta-blockers and statins. Do not start a beta-blocker on the day of surgery.
- **Stop SGLT2 inhibitors** 3 to 4 days before.
- **After a stent**, delay elective surgery. Aim for 12 months after ACS and about 6 months after stable disease. Keep aspirin if possible.
## Peripheral artery disease
- Calf pain on walking that settles with rest. Ankle-brachial index of 0.90 or below confirms it.
- Statin, antiplatelet, stop smoking, supervised walking. Low-dose rivaroxaban with aspirin suits selected patients.
- **Acute limb ischemia:** pain, pallor, pulselessness, cold, numbness, weakness. Give heparin and call vascular surgery at once.
! "Clearing" a patient for surgery. Your job is to estimate risk, lower it and communicate it.
A: Would you stent a stable lesion to make hip surgery safer? || No. Prophylactic revascularisation in stable disease did not lower death or infarction, and a new stent adds antiplatelet problems.
Q: A 70-year-old with stable angina climbs three flights without symptoms. He needs an elective knee replacement. What next?
+ Proceed without stress testing
x Nuclear stress test
x Coronary angiography
x Start metoprolol the morning of surgery
= Good function predicts low risk. Starting a beta-blocker on the day of surgery increased stroke and death.
`);
