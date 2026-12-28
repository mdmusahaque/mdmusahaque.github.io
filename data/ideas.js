/* Research Ideas section. Edit text here. builds = words found in your publication titles (linked automatically). */
window.PF = window.PF || {};
PF.ideas = [
  {
    art:'scan', field:'Healthcare AI', title:'Explainable multimodal AI for earlier diagnosis',
    question:'Can one lightweight model read scans, clinical records and genomic signals together, and show a clinician why it raised a flag?',
    approach:'Separate encoders for each data type, fused by attention; Grad-CAM, SHAP and counterfactuals tested for faithfulness, not only appearance.',
    builds:['brain tumor','Liver Cirrhosis','Cancer Drug Sensitivity'],
    data:['BraTS (brain MRI)','MIMIC-IV (clinical records, credentialed access)','GDSC (drug sensitivity)'],
    risk:'Public datasets rarely hold every data type for the same patient.', plan:'Start with two data types and train the model to cope with a missing one.',
    first:'A reproducible MRI baseline with a measured explanation-quality score.',
    ready:[3,3,2], start:'2027-01', end:'2027-09'
  },
  {
    art:'gear', field:'Robotics', title:'Exoskeletons that learn the person wearing them',
    question:'Can assistance adapt safely to each wearer’s gait, fatigue and intent, instead of following one fixed pattern?',
    approach:'Intent recognition from wearable sensors, then constrained reinforcement learning in simulation before any human-in-the-loop study.',
    builds:['Wearable Cardiorespiratory','Retroactive about Robotics'], thesis:true,
    data:['Camargo lower-limb biomechanics dataset','Musculoskeletal simulation'],
    risk:'Human testing needs hardware, ethics approval and strict safety limits.', plan:'Prove the method on recorded data and simulation first.',
    first:'Gait-phase and intent estimation that generalizes to unseen walkers.',
    ready:[2,3,2], start:'2027-03', end:'2028-03'
  },
  {
    art:'net', field:'Privacy', title:'Hospitals that learn together without sharing records',
    question:'How much accuracy and fairness can be kept when patient data never leaves its hospital?',
    approach:'Federated learning with differential privacy, evaluated hospital by hospital so weak sites are not hidden by the average.',
    builds:['Hospital Readmissions','Diabetes','IoT Complexity'],
    data:['eICU (multi-center ICU records, credentialed access)','MIMIC-IV'],
    risk:'Hospitals differ widely, which can destabilize a shared model.', plan:'Compare personalized federated methods against a simple shared baseline.',
    first:'A simulated multi-hospital benchmark for readmission or mortality risk.',
    ready:[3,2,2], start:'2027-06', end:'2028-02'
  },
  {
    art:'graph', field:'Knowledge Engineering', title:'Knowledge graphs that keep AI answerable',
    question:'Can every recommendation be traced back to medical knowledge a specialist can inspect and correct?',
    approach:'A clinical knowledge graph joined to a neural model (neurosymbolic), returning the evidence path alongside the prediction.',
    builds:['Esophageal Cancer','Parkinson','Anxiety'],
    data:['PrimeKG (precision medicine graph)','Medical ontologies'],
    risk:'Graphs are incomplete and can carry outdated facts.', plan:'Record the source of every link and report when evidence is missing.',
    first:'Evidence-path explanations for one disease area.',
    ready:[3,2,2], start:'2027-09', end:'2028-08'
  },
  {
    art:'wave', field:'Reliability', title:'Knowing when something will fail, before it does',
    question:'Can one degradation-aware model predict remaining useful life for engines, robots and wearables, with honest uncertainty?',
    approach:'Extend my degradation-distribution reliability work with deep sequence models and calibrated prediction intervals.',
    builds:['Reliability evaluation','Renewable Energy'],
    data:['NASA C-MAPSS (turbofan engines)'],
    risk:'Simulated engine data can flatter a model.', plan:'Test transfer to a second, real-world degradation source.',
    first:'A calibrated remaining-useful-life baseline on C-MAPSS.',
    ready:[3,3,3], start:'2027-02', end:'2027-11'
  }
];
