// =====================================================
// InfraPulse - Complete Mock Data
// =====================================================

export const infrastructureAssets = [
    // Roads
    { id: 'R001', name: 'MG Road Sector 4', type: 'Road', zone: 'Zone A', lat: 19.076, lng: 72.877, healthScore: 28, riskLevel: 'Critical', lastInspection: '2025-12-15', status: 'Pending', assignedTo: 'inspector-1' },
    { id: 'R002', name: 'NH-48 East Corridor', type: 'Road', zone: 'Zone A', lat: 19.082, lng: 72.883, healthScore: 45, riskLevel: 'Warning', lastInspection: '2026-01-10', status: 'Pending', assignedTo: 'inspector-2' },
    { id: 'R003', name: 'Outer Ring Road Bypass', type: 'Road', zone: 'Zone B', lat: 19.070, lng: 72.865, healthScore: 72, riskLevel: 'Healthy', lastInspection: '2026-01-22', status: 'Resolved', assignedTo: 'inspector-1' },
    { id: 'R004', name: 'Kurla Link Road', type: 'Road', zone: 'Zone B', lat: 19.065, lng: 72.879, healthScore: 19, riskLevel: 'Critical', lastInspection: '2025-11-30', status: 'Pending', assignedTo: 'inspector-3' },
    { id: 'R005', name: 'Andheri Flyover', type: 'Road', zone: 'Zone A', lat: 19.119, lng: 72.846, healthScore: 55, riskLevel: 'Warning', lastInspection: '2026-01-05', status: 'Pending', assignedTo: 'inspector-2' },
    { id: 'R006', name: 'SV Road Stretch 2', type: 'Road', zone: 'Zone C', lat: 19.105, lng: 72.836, healthScore: 81, riskLevel: 'Healthy', lastInspection: '2026-02-01', status: 'Resolved', assignedTo: 'inspector-1' },
    { id: 'R007', name: 'Sion-Panvel Highway', type: 'Road', zone: 'Zone C', lat: 19.039, lng: 72.864, healthScore: 33, riskLevel: 'Critical', lastInspection: '2025-12-01', status: 'Pending', assignedTo: 'inspector-3' },
    { id: 'R008', name: 'Thane Creek Bridge', type: 'Road', zone: 'Zone D', lat: 19.198, lng: 72.983, healthScore: 61, riskLevel: 'Warning', lastInspection: '2026-01-15', status: 'Pending', assignedTo: 'inspector-2' },
    // Water Systems
    { id: 'W001', name: 'Dharavi Water Pump Station', type: 'Water', zone: 'Zone A', lat: 19.053, lng: 72.856, healthScore: 41, riskLevel: 'Warning', lastInspection: '2026-01-08', status: 'Pending', assignedTo: 'inspector-1' },
    { id: 'W002', name: 'Bandra Reservoir #3', type: 'Water', zone: 'Zone B', lat: 19.054, lng: 72.842, healthScore: 22, riskLevel: 'Critical', lastInspection: '2025-12-20', status: 'Pending', assignedTo: 'inspector-3' },
    { id: 'W003', name: 'Powai Lake Treatment', type: 'Water', zone: 'Zone B', lat: 19.126, lng: 72.907, healthScore: 76, riskLevel: 'Healthy', lastInspection: '2026-02-05', status: 'Resolved', assignedTo: 'inspector-2' },
    { id: 'W004', name: 'Malad Water Substation', type: 'Water', zone: 'Zone C', lat: 19.188, lng: 72.848, healthScore: 58, riskLevel: 'Warning', lastInspection: '2026-01-18', status: 'Pending', assignedTo: 'inspector-1' },
    { id: 'W005', name: 'Colaba Main Pipeline', type: 'Water', zone: 'Zone A', lat: 18.906, lng: 72.815, healthScore: 85, riskLevel: 'Healthy', lastInspection: '2026-02-10', status: 'Resolved', assignedTo: 'inspector-2' },
    // Buildings
    { id: 'B001', name: 'Municipal Admin HQ', type: 'Building', zone: 'Zone A', lat: 18.940, lng: 72.835, healthScore: 68, riskLevel: 'Warning', lastInspection: '2026-01-25', status: 'Pending', assignedTo: 'inspector-3' },
    { id: 'B002', name: 'Kurla Community Center', type: 'Building', zone: 'Zone B', lat: 19.071, lng: 72.879, healthScore: 14, riskLevel: 'Critical', lastInspection: '2025-11-15', status: 'Pending', assignedTo: 'inspector-1' },
    { id: 'B003', name: 'Bhandup Sports Complex', type: 'Building', zone: 'Zone C', lat: 19.152, lng: 72.942, healthScore: 90, riskLevel: 'Healthy', lastInspection: '2026-02-12', status: 'Resolved', assignedTo: 'inspector-2' },
    { id: 'B004', name: 'Wadala Junction Office', type: 'Building', zone: 'Zone A', lat: 19.017, lng: 72.860, healthScore: 37, riskLevel: 'Critical', lastInspection: '2025-12-10', status: 'Pending', assignedTo: 'inspector-3' },
    { id: 'B005', name: 'Ghatkopar Police Station', type: 'Building', zone: 'Zone D', lat: 19.086, lng: 72.907, healthScore: 52, riskLevel: 'Warning', lastInspection: '2026-01-30', status: 'Pending', assignedTo: 'inspector-1' },
];

export const alerts = [
    { id: 'AL001', assetId: 'R001', assetName: 'MG Road Sector 4', alertType: 'Structural Crack Detected', riskScore: 87, timestamp: '2026-02-19T08:15:00', status: 'Pending', zone: 'Zone A' },
    { id: 'AL002', assetId: 'W002', assetName: 'Bandra Reservoir #3', alertType: 'Water Quality Breach', riskScore: 91, timestamp: '2026-02-19T07:30:00', status: 'Pending', zone: 'Zone B' },
    { id: 'AL003', assetId: 'B002', assetName: 'Kurla Community Center', alertType: 'Foundation Subsidence', riskScore: 95, timestamp: '2026-02-18T22:45:00', status: 'Pending', zone: 'Zone B' },
    { id: 'AL004', assetId: 'R004', assetName: 'Kurla Link Road', alertType: 'Pothole Cluster (High Density)', riskScore: 88, timestamp: '2026-02-18T16:20:00', status: 'Pending', zone: 'Zone B' },
    { id: 'AL005', assetId: 'B004', assetName: 'Wadala Junction Office', alertType: 'Roof Damage Risk', riskScore: 79, timestamp: '2026-02-18T12:00:00', status: 'Pending', zone: 'Zone A' },
    { id: 'AL006', assetId: 'R007', assetName: 'Sion-Panvel Highway', alertType: 'Pavement Failure Zone', riskScore: 82, timestamp: '2026-02-17T18:30:00', status: 'Pending', zone: 'Zone C' },
    { id: 'AL007', assetId: 'R002', assetName: 'NH-48 East Corridor', alertType: 'Lane Edge Erosion', riskScore: 61, timestamp: '2026-02-17T09:10:00', status: 'Resolved', zone: 'Zone A' },
    { id: 'AL008', assetId: 'W001', assetName: 'Dharavi Water Pump Station', alertType: 'Pressure Drop Anomaly', riskScore: 58, timestamp: '2026-02-16T14:00:00', status: 'Resolved', zone: 'Zone A' },
    { id: 'AL009', assetId: 'R005', assetName: 'Andheri Flyover', alertType: 'Expansion Joint Failure', riskScore: 66, timestamp: '2026-02-15T11:00:00', status: 'Pending', zone: 'Zone A' },
    { id: 'AL010', assetId: 'W004', assetName: 'Malad Water Substation', alertType: 'Pipe Corrosion Alert', riskScore: 54, timestamp: '2026-02-14T08:00:00', status: 'Resolved', zone: 'Zone C' },
    { id: 'AL011', assetId: 'B001', assetName: 'Municipal Admin HQ', alertType: 'Facade Crack Pattern', riskScore: 47, timestamp: '2026-02-13T16:30:00', status: 'Resolved', zone: 'Zone A' },
    { id: 'AL012', assetId: 'B005', assetName: 'Ghatkopar Police Station', alertType: 'Electrical Infrastructure Risk', riskScore: 53, timestamp: '2026-02-12T10:15:00', status: 'Pending', zone: 'Zone D' },
];

export const riskTrendData = [
    { month: 'Mar', score: 68 },
    { month: 'Apr', score: 64 },
    { month: 'May', score: 71 },
    { month: 'Jun', score: 59 },
    { month: 'Jul', score: 75 },
    { month: 'Aug', score: 62 },
    { month: 'Sep', score: 70 },
    { month: 'Oct', score: 58 },
    { month: 'Nov', score: 66 },
    { month: 'Dec', score: 54 },
    { month: 'Jan', score: 61 },
    { month: 'Feb', score: 57 },
];

export const issueDistributionData = [
    { name: 'Road Damage', value: 38, color: '#ef4444' },
    { name: 'Water Quality', value: 22, color: '#06b6d4' },
    { name: 'Structural', value: 19, color: '#f59e0b' },
    { name: 'Electrical', value: 12, color: '#8b5cf6' },
    { name: 'Drainage', value: 9, color: '#10b981' },
];

export const monthlyDegradationData = [
    { month: 'Sep', roads: 12, water: 5, buildings: 3 },
    { month: 'Oct', roads: 15, water: 7, buildings: 4 },
    { month: 'Nov', roads: 18, water: 6, buildings: 6 },
    { month: 'Dec', roads: 22, water: 9, buildings: 8 },
    { month: 'Jan', roads: 19, water: 11, buildings: 5 },
    { month: 'Feb', roads: 25, water: 8, buildings: 7 },
];

export const zoneHealthData = [
    { zone: 'Zone A', health: 58, assets: 6 },
    { zone: 'Zone B', health: 44, assets: 5 },
    { zone: 'Zone C', health: 71, assets: 4 },
    { zone: 'Zone D', health: 56, assets: 2 },
];

export const maintenancePriority = [
    { rank: 1, asset: 'Kurla Community Center', type: 'Building', score: 14, urgency: 'Immediate' },
    { rank: 2, asset: 'MG Road Sector 4', type: 'Road', score: 28, urgency: 'Immediate' },
    { rank: 3, asset: 'Bandra Reservoir #3', type: 'Water', score: 22, urgency: 'Immediate' },
    { rank: 4, asset: 'Wadala Junction Office', type: 'Building', score: 37, urgency: 'High' },
    { rank: 5, asset: 'Kurla Link Road', type: 'Road', score: 19, urgency: 'Immediate' },
    { rank: 6, asset: 'Sion-Panvel Highway', type: 'Road', score: 33, urgency: 'High' },
    { rank: 7, asset: 'Andheri Flyover', type: 'Road', score: 45, urgency: 'Medium' },
    { rank: 8, asset: 'Dharavi Water Pump Station', type: 'Water', score: 41, urgency: 'Medium' },
];

// Legacy export (kept for backward compatibility)
export const aiDamageResults = [];

// ── Type-specific AI result sets ────────────────────────────────────────────
export const aiResults = {

    road: {
        label: 'Road / Pavement',
        color: '#ef4444',
        steps: [
            { label: 'Image preprocessing & normalisation', threshold: 18 },
            { label: 'Pavement texture feature extraction (CNN)', threshold: 40 },
            { label: 'Crack & pothole pattern detection', threshold: 62 },
            { label: 'Severity classification & risk scoring', threshold: 85 },
            { label: 'Maintenance report generation', threshold: 100 },
        ],
        results: [
            {
                damageType: 'Alligator Cracking',
                confidence: 94.2,
                riskScore: 87,
                severity: 'Critical',
                explanation: 'Multiple interconnected cracks forming a pattern resembling alligator skin detected across 340 sq meters. Indicates advanced pavement fatigue and subbase failure.',
                riskFactors: [
                    'Complete pavement collapse within 3–6 months if untreated',
                    'Water infiltration accelerating subbase erosion',
                    'High vehicle impact & tyre damage risk',
                    'Risk of injury to cyclists and two-wheelers',
                ],
                fixApproach: {
                    urgency: 'Immediate (within 7 days)',
                    estimatedCost: '₹12–18 lakhs',
                    timeline: '10–14 days',
                    steps: [
                        'Close affected lane(s) and install temporary barriers',
                        'Mill damaged asphalt layer to 80–100 mm depth',
                        'Inspect and stabilise granular subbase; replace if saturated',
                        'Apply tack coat and lay 60 mm dense bituminous macadam (DBM)',
                        'Finish with 40 mm bituminous concrete (BC) wearing course',
                        'Re-apply thermoplastic road markings',
                        'Schedule 6-month follow-up structural inspection',
                    ],
                },
                bbox: { x: 10, y: 18, w: 38, h: 28, color: '#ef4444' },
            },
            {
                damageType: 'Pothole Cluster',
                confidence: 98.7,
                riskScore: 79,
                severity: 'High',
                explanation: 'Dense cluster of 12 potholes with average diameter 45 cm and depth 8 cm detected. High vehicle impact risk and water infiltration accelerating subbase erosion.',
                riskFactors: [
                    'Severe vehicle suspension & axle damage risk',
                    'Risk of motorcyclist accidents and falls',
                    'Water retention leads to subbase softening',
                    'Pothole depth could trap pedestrians and cyclists',
                ],
                fixApproach: {
                    urgency: 'High (within 14 days)',
                    estimatedCost: '₹3–6 lakhs',
                    timeline: '3–5 days',
                    steps: [
                        'Mark pothole boundary with chalk box cut (square or rectangle)',
                        'Saw-cut edges to a minimum depth of 75 mm',
                        'Remove loose material and debris; dry the cavity',
                        'Apply slow-setting bitumen emulsion tack coat',
                        'Fill with cold-mix asphalt in 50 mm lifts; compact each layer',
                        'Apply final hot-mix AC wearing course flush with road surface',
                        'Monitor for recurrence after first monsoon cycle',
                    ],
                },
                bbox: { x: 58, y: 52, w: 28, h: 22, color: '#f59e0b' },
            },
            {
                damageType: 'Lane Edge Erosion',
                confidence: 81.5,
                riskScore: 54,
                severity: 'Medium',
                explanation: 'Progressive deterioration of lane edge markings and shoulder material detected over 120 m stretch. Likely due to water runoff and heavy vehicle overhang.',
                riskFactors: [
                    'Encroachment of vehicles onto unpaved shoulders',
                    'Progressive shoulder failure leading to wider lane collapse',
                    'Hazard for pedestrians walking on shoulder',
                    'Water channelling into subgrade after heavy rain',
                ],
                fixApproach: {
                    urgency: 'Medium (within 45 days)',
                    estimatedCost: '₹1.5–3 lakhs',
                    timeline: '5–7 days',
                    steps: [
                        'Trim and re-define shoulder edge with mechanical grader',
                        'Compact shoulder material to 95% proctor density',
                        'Install concrete kerb/edging to stabilise boundary',
                        'Apply road edge sealant to prevent water infiltration',
                        'Re-paint thermoplastic edge line markings',
                        'Install reflective road studs at 10 m intervals',
                    ],
                },
                bbox: { x: 5, y: 70, w: 90, h: 12, color: '#8b5cf6' },
            },
        ],
    },

    water: {
        label: 'Water / Pipeline System',
        color: '#06b6d4',
        steps: [
            { label: 'Image calibration & colour correction', threshold: 18 },
            { label: 'Pipe wall & joint feature extraction', threshold: 40 },
            { label: 'Corrosion & leak pattern detection', threshold: 62 },
            { label: 'Flow anomaly & pressure risk scoring', threshold: 85 },
            { label: 'Maintenance report generation', threshold: 100 },
        ],
        results: [
            {
                damageType: 'Pipe Corrosion (Stage III)',
                confidence: 91.3,
                riskScore: 83,
                severity: 'Critical',
                explanation: 'Advanced oxidative corrosion on exterior pipe wall covering ~18% of surface. Wall thickness reduced below safe threshold in 3 sections. Risk of burst failure within 60 days.',
                riskFactors: [
                    'Pipe burst causing road/ground subsidence',
                    'Water supply contamination risk from corroded material',
                    'Pressure loss affecting adjacent zones',
                    'Emergency repair costs 4× more than planned replacement',
                ],
                fixApproach: {
                    urgency: 'Immediate (within 7 days)',
                    estimatedCost: '₹8–15 lakhs',
                    timeline: '7–10 days',
                    steps: [
                        'Isolate affected pipe section; notify downstream consumers',
                        'Dewater and inspect interior with CCTV camera',
                        'Apply epoxy lining to sections with wall thickness > 40%',
                        'Replace sections with wall thickness < 40% using ductile iron pipe',
                        'Apply polyethylene external wrap for future corrosion protection',
                        'Pressure test at 1.5× operating pressure before reinstatement',
                        'Schedule annual ultrasonic wall-thickness monitoring',
                    ],
                },
                bbox: { x: 12, y: 25, w: 32, h: 40, color: '#ef4444' },
            },
            {
                damageType: 'Joint Seal Failure',
                confidence: 88.4,
                riskScore: 69,
                severity: 'High',
                explanation: 'Gasket deterioration at 2 pipe joints causing micro-leakage. Estimated water loss: 340 litres/day. Seal replacement required before next monsoon.',
                riskFactors: [
                    'Water loss of ~10,000 litres/month',
                    'Surrounding soil saturation causing ground instability',
                    'Leakage attracting contaminant infiltration at low pressure',
                    'Joint failure can cascade to adjacent pipe sections',
                ],
                fixApproach: {
                    urgency: 'High (within 14 days)',
                    estimatedCost: '₹2–4 lakhs',
                    timeline: '3–4 days',
                    steps: [
                        'Shut off segment valve; excavate 1 m around each joint',
                        'Clean joint surfaces with wire brush and solvent wipe',
                        'Remove degraded rubber gasket; inspect spigot and socket condition',
                        'Install EPDM rubber gasket with correct shore hardness (55–65)',
                        'Apply joint restraint system to prevent future movement',
                        'Backfill with pea gravel to 300 mm above pipe crown',
                        'Leak-test and reinstate',
                    ],
                },
                bbox: { x: 55, y: 40, w: 20, h: 30, color: '#f59e0b' },
            },
            {
                damageType: 'Sediment Buildup',
                confidence: 76.1,
                riskScore: 41,
                severity: 'Medium',
                explanation: 'Sediment accumulation reducing effective inner diameter by ~22%. Hydraulic flushing recommended to restore full flow capacity.',
                riskFactors: [
                    'Reduced flow capacity causing pressure drop complaints',
                    'Sediment harbour for bacteria and biofilm growth',
                    'Increased pump energy consumption (15–25% higher)',
                    'Complete blockage risk if sediment compacts further',
                ],
                fixApproach: {
                    urgency: 'Medium (within 30 days)',
                    estimatedCost: '₹0.5–1.5 lakhs',
                    timeline: '1–2 days',
                    steps: [
                        'Identify upstream and downstream valve/hydrant points',
                        'Open flushing hydrant at dead-end to achieve 0.9 m/s velocity',
                        'Monitor discharge water turbidity until it clears',
                        'If turbidity persists: deploy mechanical pig flushing device',
                        'Disinfect with sodium hypochlorite at 50 mg/L for 24 hrs',
                        'Flush and sample water quality before reopening supply',
                        'Install strainer at inlet to prevent recurrence',
                    ],
                },
                bbox: { x: 10, y: 72, w: 80, h: 14, color: '#06b6d4' },
            },
        ],
    },

    building: {
        label: 'Building / Structure',
        color: '#8b5cf6',
        steps: [
            { label: 'Image preprocessing & orthorectification', threshold: 18 },
            { label: 'Structural material feature extraction', threshold: 40 },
            { label: 'Crack, spall & facade anomaly detection', threshold: 62 },
            { label: 'Load-bearing risk assessment & scoring', threshold: 85 },
            { label: 'Structural report generation', threshold: 100 },
        ],
        results: [
            {
                damageType: 'Foundation Subsidence',
                confidence: 95.1,
                riskScore: 91,
                severity: 'Critical',
                explanation: 'Differential settlement at building base consistent with soil liquefaction or underground void formation. Visible tilt of 1.8° detected. Immediate action required.',
                riskFactors: [
                    'Progressive structural collapse if settlement continues',
                    '1.8° tilt exceeds IS 1904 safe differential limit',
                    'Risk to occupants and adjacent structures',
                    'Further settlement accelerates crack propagation throughout structure',
                ],
                fixApproach: {
                    urgency: 'Immediate — evacuate if occupied',
                    estimatedCost: '₹25–60 lakhs',
                    timeline: '3–6 weeks',
                    steps: [
                        'Immediately reduce live loads; evacuate occupants if tilt > 1.5°',
                        'Commission geotechnical investigation (SPT, plate load test)',
                        'Install settlement monitoring pins and read every 48 hours',
                        'Inject polyurethane foam or cement grout into void zones',
                        'Install micropile underpinning at 4 corners and mid-spans',
                        'Apply crack injection resin to structural cracks post-stabilisation',
                        'Obtain structural safety certificate from licensed engineer before re-occupancy',
                    ],
                },
                bbox: { x: 8, y: 65, w: 84, h: 22, color: '#ef4444' },
            },
            {
                damageType: 'Facade Crack Pattern',
                confidence: 89.6,
                riskScore: 72,
                severity: 'High',
                explanation: 'Diagonal step-cracking on load-bearing facade wall indicating differential settlement. 14 cracks mapped; 3 exceed 0.3 mm structural safety threshold.',
                riskFactors: [
                    'Facade masonry spalling risk onto public walkway',
                    'Crack widths > 0.3 mm allow water ingress and rebar corrosion',
                    'Diagonal pattern indicates load redistribution to weaker zones',
                    'Winter rain cycles will widen cracks through freeze-thaw action',
                ],
                fixApproach: {
                    urgency: 'High (within 21 days)',
                    estimatedCost: '₹6–12 lakhs',
                    timeline: '10–14 days',
                    steps: [
                        'Install tell-tales across 3 critical cracks to monitor movement',
                        'If cracks are live (moving): address foundation first',
                        'Chase out cracks to a minimum 20 mm V-groove with angle grinder',
                        'Inject low-viscosity epoxy resin under gravity for cracks < 0.5 mm',
                        'Use cementitious grout injection for cracks > 0.5 mm',
                        'Apply stainless steel helical bar stitching at 300 mm spacing',
                        'Finish with matching texture render; apply anti-carbonation coating',
                    ],
                },
                bbox: { x: 20, y: 15, w: 30, h: 55, color: '#f59e0b' },
            },
            {
                damageType: 'Roof Membrane Damage',
                confidence: 77.8,
                riskScore: 53,
                severity: 'Medium',
                explanation: 'Waterproof membrane blistering and puncture detected over 62 sq m of roof area. Risk of rainwater ingress to structural slab.',
                riskFactors: [
                    'Rainwater ingress leading to RCC slab corrosion',
                    'Wet insulation loses 70–90% of thermal efficiency',
                    'Moisture migration into internal walls causing mould growth',
                    'Ponding water adds structural dead load (1 cm = 10 kg/m²)',
                ],
                fixApproach: {
                    urgency: 'Medium (before next monsoon)',
                    estimatedCost: '₹3–7 lakhs',
                    timeline: '5–8 days',
                    steps: [
                        'Conduct infrared thermography scan to map all wet insulation zones',
                        'Remove blistered membrane and wet insulation in affected 62 sq m',
                        'Clean and prime the existing slab surface',
                        'Lay new 3 mm APP-modified bitumen membrane with torch application',
                        'Install 50 mm EPS board insulation; cover with protection screed',
                        'Flash all upstands, pipes, and drain outlets with prefabricated collars',
                        'Flood-test entire roof with 25 mm water for 48 hours before approval',
                    ],
                },
                bbox: { x: 15, y: 5, w: 70, h: 20, color: '#8b5cf6' },
            },
        ],
    },

    unknown: {
        label: 'Unknown Infrastructure',
        color: '#6b7280',
        steps: [
            { label: 'Image preprocessing & analysis', threshold: 20 },
            { label: 'General feature extraction (ResNet-50)', threshold: 45 },
            { label: 'Surface anomaly detection', threshold: 70 },
            { label: 'Generic risk assessment', threshold: 90 },
            { label: 'Preliminary report generation', threshold: 100 },
        ],
        results: [
            {
                damageType: 'Surface Deterioration (Unclassified)',
                confidence: 63.4,
                riskScore: 48,
                severity: 'Medium',
                explanation: 'General surface deterioration detected. Infrastructure type could not be precisely classified from this image. Results are based on a generic surface analysis model with lower confidence.',
                riskFactors: [
                    'Unclassified damage may mask higher-severity issues',
                    'Generic model confidence is 30% lower than type-specific models',
                    'Without type identification, repair cost estimation is unreliable',
                ],
                fixApproach: {
                    urgency: 'Advisory — re-submit with labelled image',
                    estimatedCost: 'TBD after classification',
                    timeline: 'TBD',
                    steps: [
                        'Upload a clearly labelled image (e.g. road_damage.jpg, pump_station.png)',
                        'Ensure image shows the infrastructure asset clearly without obstructions',
                        'Use minimum 500×500 px resolution for accurate detection',
                        'Consult a field inspector for on-site assessment in the interim',
                    ],
                },
                bbox: { x: 20, y: 20, w: 60, h: 60, color: '#6b7280' },
            },
        ],
    },
};
export const roles = {
    superAdmin: {
        id: 'superAdmin',
        label: 'Super Admin',
        description: 'City Level — Full Access',
        color: 'indigo',
        zones: ['Zone A', 'Zone B', 'Zone C', 'Zone D'],
        name: 'Dr. Rajesh Kumar',
        avatar: 'RK',
    },
    zoneOfficer: {
        id: 'zoneOfficer',
        label: 'Zone Officer',
        description: 'Zone A & B — Partial Access',
        color: 'cyan',
        zones: ['Zone A', 'Zone B'],
        name: 'Priya Sharma',
        avatar: 'PS',
    },
    fieldInspector: {
        id: 'fieldInspector',
        label: 'Field Inspector',
        description: 'Assigned Assets Only',
        color: 'emerald',
        zones: ['Zone A'],
        assignedTo: 'inspector-1',
        name: 'Amit Patel',
        avatar: 'AP',
    },
};
