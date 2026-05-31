const productsData = [
    {
        id: 1,
        category: "wall",
        badge: "new",
        name: "AirCool Pro X1",
        description: {
            ko: "초슬림 디자인의 프리미엄 벽걸이 에어컨. AI 스마트 쿨링과 5단계 공기 정화 시스템을 탑재했습니다.",
            en: "Premium wall-mounted AC with ultra-slim design. Features AI Smart Cooling and 5-stage air purification.",
            ja: "超スリムデザインのプレミアム壁掛けエアコン。AIスマート冷却と5段階空気清浄システムを搭載。",
            zh: "超薄设计的 premium 壁挂式空调。配备AI智能制冷和5级空气净化系统。",
            es: "Aire acondicionado de pared premium con diseno ultra delgado. Incluye refrigeracion inteligente AI y purificacion de aire de 5 etapas.",
            fr: "Climatiseur mural premium au design ultra-fin. Equipe du refroidissement intelligent IA et d'une purification d'air en 5 etapes."
        },
        longDesc: {
            ko: "AirCool Pro X1은 28mm의 초슬림 디자인으로 어떤 인테리어에도 조화롭게 어울립니다. AI 딥러닝 엔진이 2주간의 사용 패턴을 분석하여 자동으로 최적의 냉방 스케줄을 생성합니다. 5단계 공기 정화 시스템(프리필터, 헤파필터, 탈취필터, 항균필터, 이온발생기)으로 실내 공기를 완벽하게 정화합니다. Wi-Fi 6 지원으로 더 빠르고 안정적인 스마트폰 연결이 가능합니다.",
            en: "The AirCool Pro X1 features an ultra-slim 28mm design that complements any interior. The AI deep learning engine analyzes usage patterns over 2 weeks to automatically create optimal cooling schedules. The 5-stage air purification system (pre-filter, HEPA filter, deodorizing filter, antibacterial filter, ion generator) perfectly purifies indoor air. Wi-Fi 6 support enables faster and more stable smartphone connectivity.",
            ja: "AirCool Pro X1は28mmの超スリムデザインで、どんなインテリアにも調和します。AIディープラーニングエンジンが2週間の使用パターンを分析し、自動的に最適な冷房スケジュールを作成します。5段階空気清浄システム（プレフィルター、HEPAフィルター、脱臭フィルター、抗菌フィルター、イオン発生器）で室内空気を完全に清浄します。Wi-Fi 6対応で、より速く安定したスマートフォン接続が可能です。",
            zh: "AirCool Pro X1 采用 28mm 超薄设计，可与任何室内装饰完美融合。AI 深度学习引擎分析两周的使用模式，自动生成最佳制冷计划。5 级空气净化系统（预过滤网、HEPA 滤网、除臭滤网、抗菌滤网、离子发生器）可完美净化室内空气。支持 Wi-Fi 6，实现更快、更稳定的智能手机连接。",
            es: "El AirCool Pro X1 cuenta con un diseno ultra delgado de 28 mm que complementa cualquier interior. El motor de aprendizaje profundo de IA analiza los patrones de uso durante 2 semanas para crear automaticamente horarios de enfriamiento optimos. El sistema de purificacion de aire de 5 etapas (prefiltro, filtro HEPA, filtro desodorante, filtro antibacteriano, generador de iones) purifica perfectamente el aire interior. La compatibilidad con Wi-Fi 6 permite una conexion mas rapida y estable con el smartphone.",
            fr: "L'AirCool Pro X1 dispose d'un design ultra-fin de 28 mm qui s'accorde avec tout interieur. Le moteur d'apprentissage profond IA analyse les habitudes d'utilisation sur 2 semaines pour creer automatiquement des horaires de refroidissement optimaux. Le systeme de purification d'air en 5 etapes (prefiltre, filtre HEPA, filtre desodorisant, filtre antibacterien, generateur d'ions) purifie parfaitement l'air interieur. La prise en charge du Wi-Fi 6 permet une connectivite smartphone plus rapide et stable."
        },
        specs: { btu: "12,000", area: "49.5", noise: "18", power: "1,200W", efficiency: "A+++", weight: "9.5kg" },
        priceUSD: 990,
        icon: "wall",
        colors: ["White", "Silver", "Black"],
        features: ["AI Smart Cooling", "Wi-Fi 6", "5-Stage Purification", "Voice Control"]
    },
    {
        id: 2,
        category: "stand",
        badge: "best",
        name: "AirCool Stand S2",
        description: {
            ko: "넓은 공간을 위한 강력한 스탠드 에어컨. 360도 전방위 냉방과 에너지 효율 A+++ 등급을 자랑합니다.",
            en: "Powerful floor-standing AC for large spaces. 360 all-around cooling with A+++ energy efficiency.",
            ja: "広い空間向けのパワフルな床置きエアコン。360度全方位冷房とエネルギー効率A+++等級。",
            zh: "为大空间设计的强劲立柜式空调。360度全方位制冷，能效等级A+++。",
            es: "Potente aire acondicionado de pie para espacios grandes. Refrigeracion 360 con eficiencia energetica A+++.",
            fr: "Climatiseur sur pied puissant pour grands espaces. Refroidissement a 360 avec efficacite energetique A+++."
        },
        longDesc: {
            ko: "AirCool Stand S2는 360도 회전 송풍구와 15m 초장거리 풍량으로 거실이나 사무실 같은 넓은 공간을 빠르고 균일하게 냉방합니다. 듀얼 인버터 컴프레서로 냉방 속도는 2배 빠르게, 전력 소비는 45% 절감합니다. 공기청정 기능이 내장되어 있어 별도의 공기청정기가 필요 없습니다. 이동식 바퀴가 장착되어 설치 위치를 자유롭게 변경할 수 있습니다.",
            en: "The AirCool Stand S2 cools large spaces like living rooms and offices quickly and evenly with 360-degree rotating air vents and 15m ultra-long airflow. The dual inverter compressor doubles cooling speed while reducing power consumption by 45%. Built-in air purification eliminates the need for a separate air purifier. Equipped with castor wheels for easy repositioning.",
            ja: "AirCool Stand S2は360度回転送風口と15mの超長距離風量で、リビングやオフィスなどの広い空間を速く均一に冷房します。デュアルインバーターコンプレッサーで冷房速度は2倍速く、電力消費は45%削減されます。空気清浄機能が内蔵されているため、別途空気清浄機は必要ありません。キャスター付きで設置位置を自由に変更できます。",
            zh: "AirCool Stand S2 采用 360 度旋转出风口和 15 米超远风量，可快速均匀地为客厅或办公室等大空间制冷。双变频压缩机使制冷速度提高一倍，同时降低 45% 的功耗。内置空气净化功能，无需单独购买空气净化器。配有脚轮，可自由移动安装位置。",
            es: "El AirCool Stand S2 enfria rapidamente y uniformemente espacios grandes como salas de estar y oficinas con rejillas de aire giratorias de 360 grados y flujo de aire ultralargo de 15 m. El compresor de inversor dual duplica la velocidad de enfriamiento mientras reduce el consumo de energia en un 45%. La purificacion de aire incorporada elimina la necesidad de un purificador de aire separado. Equipado con ruedas giratorias para un facil reposicionamiento.",
            fr: "L'AirCool Stand S2 refroidit rapidement et uniformement les grands espaces comme les salons et les bureaux grace a des bouches d'air rotatives a 360 degres et un flux d'air ultra-long de 15 m. Le compresseur a double onduleur double la vitesse de refroidissement tout en reduisant la consommation d'energie de 45 %. La purification d'air integree elimine le besoin d'un purificateur d'air separe. Equipe de roulettes pour un repositionnement facile."
        },
        specs: { btu: "18,000", area: "82.6", noise: "22", power: "1,800W", efficiency: "A+++", weight: "18.2kg" },
        priceUSD: 1490,
        icon: "stand",
        colors: ["White", "Champagne Gold"],
        features: ["360 Cooling", "Dual Inverter", "Air Purifier", "Castor Wheels"]
    },
    {
        id: 3,
        category: "wall",
        badge: "sale",
        name: "AirCool Mini M1",
        description: {
            ko: "작은 방에 최적화된 컴팩트 에어컨. 소음 없는 쾌적함과 간편한 설치가 특징입니다.",
            en: "Compact AC optimized for small rooms. Features noise-free comfort and easy installation.",
            ja: "小さな部屋に最適化されたコンパクトエアコン。静音快適性と簡単な設置が特徴。",
            zh: "专为小房间优化的紧凑型空调。特点是静音舒适和安装简便。",
            es: "AC compacto optimizado para habitaciones pequenas. Confort sin ruido e instalacion facil.",
            fr: "Climatiseur compact optimise pour les petites pieces. Confort silencieux et installation facile."
        },
        longDesc: {
            ko: "AirCool Mini M1은 16dB의 극저소음으로 도서관보다 조용한 환경을 제공합니다. 1인 가구나 침실에 최적화된 컴팩트 사이즈로 공간을 효율적으로 활용할 수 있습니다. DIY 설치 키트가 포함되어 있어 전문 기사 없이도 30분이면 설치 완료. 수면 모드에서는 바람 세기와 온도를 자동으로 조절하여 깊은 수면을 돕습니다. 에너지 소비량이 월평균 15,000원 이하로 경제적입니다.",
            en: "The AirCool Mini M1 provides an environment quieter than a library at just 16dB. Its compact size is optimized for single-person households and bedrooms, maximizing space efficiency. The included DIY installation kit allows setup in just 30 minutes without a professional technician. Sleep mode automatically adjusts airflow and temperature for deep, restful sleep. Average monthly energy cost is under $15, making it highly economical.",
            ja: "AirCool Mini M1は16dBの極超低音で、図書館より静かな環境を提供します。1人暮らしや寝室に最適化されたコンパクトサイズで、空間を効率的に活用できます。DIY設置キットが付属しているため、専門業者なしでも30分で設置完了。睡眠モードでは風量と温度を自動調整し、深い睡眠をサポートします。エネルギー消費量は月平均1,500円以下と経済的です。",
            zh: "AirCool Mini M1 仅 16 分贝的超低噪音，提供比图书馆更安静的环境。紧凑尺寸专为单身公寓和卧室优化，高效利用空间。包含 DIY 安装套件，无需专业人员 30 分钟即可完成安装。睡眠模式自动调节风量和温度，助您进入深度睡眠。平均每月能耗成本低于 15 美元，非常经济。",
            es: "El AirCool Mini M1 proporciona un entorno mas silencioso que una biblioteca con solo 16 dB. Su tamano compacto esta optimizado para hogares unipersonales y dormitorios, maximizando la eficiencia del espacio. El kit de instalacion DIY incluido permite la configuracion en solo 30 minutos sin un tecnico profesional. El modo sueno ajusta automaticamente el flujo de aire y la temperatura para un sueno profundo y reparador. El costo energetico mensual promedio es inferior a $15, lo que lo hace muy economico.",
            fr: "L'AirCool Mini M1 offre un environnement plus silencieux qu'une bibliotheque avec seulement 16 dB. Sa taille compacte est optimisee pour les menages d'une personne et les chambres, maximisant l'efficacite de l'espace. Le kit d'installation DIY inclus permet une installation en seulement 30 minutes sans technicien professionnel. Le mode sommeil ajuste automatiquement le debit d'air et la temperature pour un sommeil profond et reparateur. Le cout energetique mensuel moyen est inferieur a 15 $, ce qui le rend tres economique."
        },
        specs: { btu: "9,000", area: "33.0", noise: "16", power: "800W", efficiency: "A++", weight: "7.2kg" },
        priceUSD: 690,
        icon: "wall",
        colors: ["White", "Mint"],
        features: ["Ultra Quiet 16dB", "DIY Install", "Sleep Mode", "Energy Saving"]
    },
    {
        id: 4,
        category: "system",
        badge: "new",
        name: "AirCool Central C5",
        description: {
            ko: "전문가용 시스템 에어컨. 최대 8개의 실내기를 연동하여 빌딩 전체를 효율적으로 냉방합니다.",
            en: "Professional system AC. Connects up to 8 indoor units for efficient whole-building cooling.",
            ja: "業務用システムエアコン。最大8台の室内機を連動させ、建物全体を効率的に冷房。",
            zh: "专业系统空调。最多可联动8台室内机，高效为整栋建筑供冷。",
            es: "AC de sistema profesional. Conecta hasta 8 unidades interiores para refrigeracion eficiente de todo el edificio.",
            fr: "Climatiseur central professionnel. Connecte jusqu'a 8 unites interieures pour le refroidissement efficace de tout l'immeuble."
        },
        longDesc: {
            ko: "AirCool Central C5는 상업용 빌딩, 호텔, 병원 등 대형 시설을 위한 최첨단 시스템 에어컨입니다. 하나의 실외기에 최대 8대의 실내기를 연결하여 개별 온도 제어가 가능합니다. 중앙 관리 시스템(CMS)을 통해 모든 실내기의 상태를 실시간으로 모니터링하고 제어할 수 있습니다. VRF(Variable Refrigerant Flow) 기술로 사용하지 않는 공간에는 냉매를 공급하지 않아 에너지를 최대 50% 절감합니다. 24/7 연속 가동이 가능한 산업용 등급의 내구성을 갖추고 있습니다.",
            en: "The AirCool Central C5 is a state-of-the-art system air conditioner for commercial buildings, hotels, hospitals, and other large facilities. Connect up to 8 indoor units to one outdoor unit for individual temperature control in each zone. The Central Management System (CMS) allows real-time monitoring and control of all indoor units. VRF (Variable Refrigerant Flow) technology stops refrigerant flow to unused areas, saving up to 50% energy. Built with industrial-grade durability for 24/7 continuous operation.",
            ja: "AirCool Central C5は、商業ビル、ホテル、病院などの大型施設向けの最先端システムエアコンです。1台の室外機に最大8台の室内機を接続し、各ゾーンの個別温度制御が可能です。中央管理システム（CMS）ですべての室内機の状態をリアルタイムで監視・制御できます。VRF（変冷媒流量）技術で、使用しない空間には冷媒を供給しないため、エネルギーを最大50%節約します。24時間365日連続運転が可能な産業用グレードの耐久性を備えています。",
            zh: "AirCool Central C5 是一款适用于商业建筑、酒店、医院等大型设施的先进系统空调。一台室外机最多可连接 8 台室内机，实现各区域独立温控。中央管理系统 (CMS) 可实时监控和控制所有室内机。VRF（变制冷剂流量）技术可停止向未使用区域供应制冷剂，节省高达 50% 的能源。具备工业级耐用性，可 24/7 连续运行。",
            es: "El AirCool Central C5 es un aire acondicionado de sistema de ultima generacion para edificios comerciales, hoteles, hospitales y otras grandes instalaciones. Conecte hasta 8 unidades interiores a una unidad exterior para el control de temperatura individual en cada zona. El Sistema de Gestion Central (CMS) permite monitorear y controlar todas las unidades interiores en tiempo real. La tecnologia VRF (Flujo Variable de Refrigerante) detiene el flujo de refrigerante a las areas no utilizadas, ahorrando hasta un 50 % de energia. Construido con durabilidad de grado industrial para operacion continua 24/7.",
            fr: "L'AirCool Central C5 est un climatiseur systeme de pointe pour les batiments commerciaux, les hotels, les hopitaux et autres grandes installations. Connectez jusqu'a 8 unites interieures a une unite exterieure pour un controle de temperature individuel dans chaque zone. Le Systeme de Gestion Central (CMS) permet la surveillance et le controle en temps reel de toutes les unites interieures. La technologie VRF (Debit Variable de Frigorigene) arrete le flux de frigorigene vers les zones inutilisees, economisant jusqu'a 50 % d'energie. Construit avec une durabilite de qualite industrielle pour un fonctionnement continu 24h/24 et 7j/7."
        },
        specs: { btu: "36,000", area: "165.2", noise: "28", power: "3,500W", efficiency: "A+++", weight: "45.0kg" },
        priceUSD: 3490,
        icon: "system",
        colors: ["White"],
        features: ["VRF Technology", "CMS Control", "8-Zone Control", "24/7 Operation"]
    },
    {
        id: 5,
        category: "window",
        badge: "best",
        name: "AirCool Window W3",
        description: {
            ko: "설치가 간편한 창문형 에어컨. 임대 주택이나 사무실에 최적이며 강력한 냉방 성능을 제공합니다.",
            en: "Easy-to-install window AC. Ideal for rentals and offices with powerful cooling performance.",
            ja: "設置が簡単な窓用エアコン。賃貸住宅やオフィスに最適で、強力な冷房性能を提供。",
            zh: "安装简便的窗式空调。最适合出租屋和办公室，提供强劲制冷性能。",
            es: "AC de ventana facil de instalar. Ideal para alquileres y oficinas con potente rendimiento de refrigeracion.",
            fr: "Climatiseur de fenetre facile a installer. Ideal pour locations et bureaux avec performances de refroidissement puissantes."
        },
        longDesc: {
            ko: "AirCool Window W3는 창틀에 걸쳐 설치하는 방식으로 별도의 실외기 배관 공사가 필요 없습니다. 20분이면 설치 완료할 수 있는 플러그앤플레이 디자인입니다. 이중 창문에도 설치 가능한 슬라이딩 키트가 기본 포함되어 있습니다. 야간 모드에서는 LED 디스플레이가 자동으로 꺼지고 팬 속도가 최저로 조절되어 편안한 수면 환경을 제공합니다. 여름철 폭염에도 강력한 10,000 BTU 냉방 성능으로 시원함을 보장합니다.",
            en: "The AirCool Window W3 installs by straddling the window frame, eliminating the need for separate outdoor unit piping work. The plug-and-play design allows installation in just 20 minutes. A sliding kit for double windows is included as standard. Night mode automatically turns off the LED display and adjusts fan speed to minimum for a comfortable sleep environment. The powerful 10,000 BTU cooling performance guarantees cool comfort even during summer heat waves.",
            ja: "AirCool Window W3は窓枠にまたがって設置する方式で、別途室外機配管工事は不要です。20分で設置完了できるプラグアンドプレイデザインです。二重窓にも設置可能なスライディングキットが標準付属されています。ナイトモードではLEDディスプレイが自動的に消灯し、ファン速度が最低に調整されて快適な睡眠環境を提供します。夏の猛暑期でも強力な10,000 BTUの冷房性能で涼しさを保証します。",
            zh: "AirCool Window W3 采用跨窗框安装方式，无需单独的室外机管道工程。即插即用设计，20 分钟即可完成安装。标配适用于双层窗户的滑动套件。夜间模式自动关闭 LED 显示屏并将风扇速度调至最低，提供舒适的睡眠环境。即使在夏季热浪中，强大的 10,000 BTU 制冷性能也能保证凉爽舒适。",
            es: "El AirCool Window W3 se instala a horcajadas sobre el marco de la ventana, eliminando la necesidad de trabajos de tuberia de unidad exterior separada. El diseno plug-and-play permite la instalacion en solo 20 minutos. Un kit deslizante para ventanas dobles esta incluido de serie. El modo nocturno apaga automaticamente la pantalla LED y ajusta la velocidad del ventilador al minimo para un ambiente de sueno comodo. El potente rendimiento de enfriamiento de 10.000 BTU garantiza frescura incluso durante las olas de calor del verano.",
            fr: "L'AirCool Window W3 s'installe a cheval sur le cadre de la fenetre, eliminant le besoin de travaux de tuyauterie d'unite exterieure separee. Le design plug-and-play permet une installation en seulement 20 minutes. Un kit coulissant pour fenetres doubles est inclus en standard. Le mode nuit eteint automatiquement l'affichage LED et regle la vitesse du ventilateur au minimum pour un environnement de sommeil confortable. La puissante performance de refroidissement de 10 000 BTU garantit la fraicheur meme pendant les vagues de chaleur estivales."
        },
        specs: { btu: "10,000", area: "41.3", noise: "24", power: "1,000W", efficiency: "A+", weight: "22.5kg" },
        priceUSD: 540,
        icon: "window",
        colors: ["White"],
        features: ["Plug & Play", "Sliding Kit", "Night Mode", "Heat Wave Ready"]
    },
    {
        id: 6,
        category: "wall",
        badge: "new",
        name: "AirCool Elite E9",
        description: {
            ko: "최상위 프리미엄 벽걸이 에어컨. 금간 패널 디자인과 음성 제어, UV 살균 기능을 갖추고 있습니다.",
            en: "Top-tier premium wall AC. Features gold panel design, voice control, and UV sterilization.",
            ja: "最上位プレミアム壁掛けエアコン。ゴールドパネルデザインと音声制御、UV殺菌機能を搭載。",
            zh: "顶级 premium 壁挂式空调。配备金面板设计、语音控制和紫外线杀菌功能。",
            es: "AC de pared premium de gama alta. Diseno de panel dorado, control por voz y esterilizacion UV.",
            fr: "Climatiseur mural premium haut de gamme. Design de panneau dore, controle vocal et sterilisation UV."
        },
        longDesc: {
            ko: "AirCool Elite E9는 프리미엄 금간 패널과 브러시드 메탈 마감으로 고급스러운 분위기를 연출합니다. Amazon Alexa, Google Assistant, Apple HomeKit과 연동하여 음성으로 완벽하게 제어할 수 있습니다. 내장 UV-C LED가 내부 코일을 99.9% 살균하여 항상 깨끗한 공기를 유지합니다. 이중 진동 방지 시스템으로 17dB의 극정음을 실현했습니다. 전용 앱을 통해 전력 사용량을 일/주/월 단위로 분석하고 에너지 절약 팁을 제공받을 수 있습니다.",
            en: "The AirCool Elite E9 creates a luxurious atmosphere with its premium gold panel and brushed metal finish. Fully voice-controllable via integration with Amazon Alexa, Google Assistant, and Apple HomeKit. The built-in UV-C LED sterilizes the internal coils by 99.9%, always maintaining clean air. A dual vibration damping system achieves an ultra-quiet 17dB. The dedicated app analyzes power usage by day, week, and month, providing energy-saving tips.",
            ja: "AirCool Elite E9は、プレミアムゴールドパネルとブラッシュドメタル仕上げで高級感あふれる雰囲気を演出します。Amazon Alexa、Google Assistant、Apple HomeKitと連携し、音声で完璧に制御できます。内蔵UV-C LEDが内部コイルを99.9%殺菌し、常に清潔な空気を保ちます。二重振動防止システムで17dBの極静音を実現しました。専用アプリで電力使用量を日/週/月単位で分析し、省エネのヒントを提供します。",
            zh: "AirCool Elite E9 采用 premium 金面板和拉丝金属饰面，营造出奢华氛围。通过与 Amazon Alexa、Google Assistant 和 Apple HomeKit 联动，可实现完美的语音控制。内置 UV-C LED 可对内部盘管进行 99.9% 杀菌，始终保持空气清洁。双振动阻尼系统实现了 17 分贝的超静音。专用应用程序可按日、周、月分析用电量，并提供节能建议。",
            es: "El AirCool Elite E9 crea una atmosfera lujosa con su panel dorado premium y acabado de metal cepillado. Totalmente controlable por voz mediante la integracion con Amazon Alexa, Google Assistant y Apple HomeKit. El LED UV-C incorporado esteriliza las bobinas internas en un 99,9 %, manteniendo siempre el aire limpio. Un sistema de amortiguacion de vibraciones dual logra un ultra silencioso de 17 dB. La aplicacion dedicada analiza el consumo de energia por dia, semana y mes, proporcionando consejos de ahorro de energia.",
            fr: "L'AirCool Elite E9 cree une atmosphere luxueuse avec son panneau dore premium et sa finition metal brosse. Entierement controlable par la voix via l'integration avec Amazon Alexa, Google Assistant et Apple HomeKit. La LED UV-C integree sterilise les serpentins internes a 99,9 %, maintenant toujours l'air propre. Un systeme d'amortissement des vibrations dual realise un ultra-silencieux de 17 dB. L'application dediee analyse la consommation d'energie par jour, semaine et mois, fournissant des conseils d'economie d'energie."
        },
        specs: { btu: "15,000", area: "66.1", noise: "17", power: "1,500W", efficiency: "A+++", weight: "11.0kg" },
        priceUSD: 1390,
        icon: "wall",
        colors: ["Champagne Gold", "Midnight Black"],
        features: ["Gold Panel", "Voice Control", "UV-C Sterilization", "Power Analytics"]
    }
];

// Exchange rates (base: USD) - updated 2025-05-24
const exchangeRates = {
    USD: 1.0,
    KRW: 1350.0,
    JPY: 149.5,
    CNY: 7.24,
    EUR: 0.92
};

const currencySymbols = {
    ko: { code: 'KRW', symbol: '₩', locale: 'ko-KR' },
    en: { code: 'USD', symbol: '$', locale: 'en-US' },
    ja: { code: 'JPY', symbol: '¥', locale: 'ja-JP' },
    zh: { code: 'CNY', symbol: '¥', locale: 'zh-CN' },
    es: { code: 'EUR', symbol: '€', locale: 'es-ES' },
    fr: { code: 'EUR', symbol: '€', locale: 'fr-FR' }
};

function formatPrice(priceUSD, lang) {
    const curr = currencySymbols[lang] || currencySymbols.en;
    const rate = exchangeRates[curr.code] || 1.0;
    const converted = Math.round(priceUSD * rate);

    if (lang === 'ko') {
        return '₩' + converted.toLocaleString('ko-KR');
    } else if (lang === 'ja') {
        return '¥' + converted.toLocaleString('ja-JP');
    } else if (lang === 'zh') {
        return '¥' + converted.toLocaleString('zh-CN');
    } else if (lang === 'es' || lang === 'fr') {
        return converted.toLocaleString('es-ES') + ' €';
    } else {
        return '$' + priceUSD.toLocaleString('en-US');
    }
}

function getProductSVG(type, id) {
    const uniqueId = type + id;
    const svgs = {
        wall: `<svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="wallBody${uniqueId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="100%" stop-color="#f5f5f5"/>
                </linearGradient>
                <linearGradient id="wallAccent${uniqueId}" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#0f4c5c"/>
                    <stop offset="100%" stop-color="#1a6b7d"/>
                </linearGradient>
                <filter id="shadow${uniqueId}" x="-10%" y="-10%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#0f4c5c" flood-opacity="0.12"/>
                </filter>
            </defs>
            <rect x="20" y="25" width="240" height="130" rx="16" fill="url(#wallBody${uniqueId})" stroke="#e0e0e0" stroke-width="1" filter="url(#shadow${uniqueId})"/>
            <rect x="20" y="25" width="240" height="8" rx="4" fill="url(#wallAccent${uniqueId})"/>
            <rect x="40" y="55" width="100" height="42" rx="8" fill="#f8f9fa" stroke="#e9ecef" stroke-width="1"/>
            <text x="52" y="82" font-family="'Playfair Display', Georgia, serif" font-size="22" fill="#0f4c5c" font-weight="700">24°</text>
            <text x="90" y="82" font-family="'DM Sans', sans-serif" font-size="12" fill="#6b6b7b" font-weight="500">C</text>
            <circle cx="225" cy="76" r="10" fill="#e07a5f" opacity="0.9">
                <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite"/>
            </circle>
            <rect x="40" y="115" width="200" height="4" rx="2" fill="#e9ecef"/>
            <rect x="40" y="124" width="160" height="3" rx="1.5" fill="#dee2e6"/>
            <rect x="40" y="131" width="180" height="3" rx="1.5" fill="#e9ecef"/>
            <path d="M40 145 Q80 140 120 145 T200 145 T260 145" stroke="#0f4c5c" stroke-width="1.5" fill="none" opacity="0.2"/>
        </svg>`,
        stand: `<svg viewBox="0 0 280 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="standBody${uniqueId}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="100%" stop-color="#f0f0f0"/>
                </linearGradient>
                <linearGradient id="standBase${uniqueId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#f8f8f8"/>
                    <stop offset="100%" stop-color="#e0e0e0"/>
                </linearGradient>
                <filter id="shadowS${uniqueId}" x="-10%" y="-10%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="10" stdDeviation="15" flood-color="#0f4c5c" flood-opacity="0.1"/>
                </filter>
            </defs>
            <rect x="80" y="15" width="120" height="140" rx="16" fill="url(#standBody${uniqueId})" stroke="#e0e0e0" stroke-width="1" filter="url(#shadowS${uniqueId})"/>
            <rect x="80" y="15" width="120" height="8" rx="4" fill="url(#wallAccent${uniqueId})"/>
            <rect x="95" y="45" width="90" height="50" rx="10" fill="#f8f9fa" stroke="#e9ecef" stroke-width="1"/>
            <text x="108" y="78" font-family="'Playfair Display', Georgia, serif" font-size="20" fill="#0f4c5c" font-weight="700">22°</text>
            <text x="142" y="78" font-family="'DM Sans', sans-serif" font-size="11" fill="#6b6b7b" font-weight="500">C</text>
            <circle cx="175" cy="70" r="8" fill="#e07a5f" opacity="0.8">
                <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite"/>
            </circle>
            <rect x="95" y="110" width="90" height="3" rx="1.5" fill="#e9ecef"/>
            <rect x="95" y="117" width="70" height="2.5" rx="1.25" fill="#dee2e6"/>
            <rect x="95" y="123" width="80" height="2.5" rx="1.25" fill="#e9ecef"/>
            <rect x="110" y="155" width="60" height="50" rx="10" fill="url(#standBase${uniqueId})" stroke="#d0d0d0" stroke-width="1"/>
            <circle cx="125" cy="195" r="5" fill="#c0c0c0"/>
            <circle cx="155" cy="195" r="5" fill="#c0c0c0"/>
            <rect x="130" y="165" width="20" height="30" rx="4" fill="#e9ecef"/>
        </svg>`,
        system: `<svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="sysUnit${uniqueId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="100%" stop-color="#f5f5f5"/>
                </linearGradient>
                <filter id="shadowSys${uniqueId}" x="-10%" y="-10%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#0f4c5c" flood-opacity="0.1"/>
                </filter>
            </defs>
            <rect x="15" y="30" width="100" height="80" rx="10" fill="url(#sysUnit${uniqueId})" stroke="#e0e0e0" stroke-width="1" filter="url(#shadowSys${uniqueId})"/>
            <rect x="15" y="30" width="100" height="6" rx="3" fill="#0f4c5c"/>
            <rect x="25" y="48" width="40" height="22" rx="5" fill="#f8f9fa" stroke="#e9ecef"/>
            <text x="32" y="64" font-family="'DM Sans', sans-serif" font-size="10" fill="#0f4c5c" font-weight="600">20°</text>
            <rect x="160" y="30" width="100" height="80" rx="10" fill="url(#sysUnit${uniqueId})" stroke="#e0e0e0" stroke-width="1" filter="url(#shadowSys${uniqueId})"/>
            <rect x="160" y="30" width="100" height="6" rx="3" fill="#0f4c5c"/>
            <rect x="170" y="48" width="40" height="22" rx="5" fill="#f8f9fa" stroke="#e9ecef"/>
            <text x="177" y="64" font-family="'DM Sans', sans-serif" font-size="10" fill="#0f4c5c" font-weight="600">21°</text>
            <path d="M120 70 L150 70" stroke="#0f4c5c" stroke-width="2" stroke-dasharray="6 3" opacity="0.4"/>
            <polygon points="145,65 155,70 145,75" fill="#0f4c5c" opacity="0.4"/>
            <rect x="70" y="120" width="140" height="35" rx="8" fill="#f8f9fa" stroke="#e0e0e0" stroke-width="1"/>
            <circle cx="90" cy="137" r="7" fill="#e07a5f" opacity="0.7"/>
            <circle cx="115" cy="137" r="7" fill="#e07a5f" opacity="0.5"/>
            <rect x="135" y="130" width="60" height="14" rx="4" fill="#e9ecef"/>
            <rect x="140" y="134" width="30" height="6" rx="2" fill="#dee2e6"/>
        </svg>`,
        window: `<svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="winBody${uniqueId}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="100%" stop-color="#f5f5f5"/>
                </linearGradient>
                <filter id="shadowW${uniqueId}" x="-10%" y="-10%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#0f4c5c" flood-opacity="0.1"/>
                </filter>
            </defs>
            <rect x="30" y="15" width="220" height="150" rx="16" fill="url(#winBody${uniqueId})" stroke="#e0e0e0" stroke-width="1" filter="url(#shadowW${uniqueId})"/>
            <rect x="30" y="15" width="220" height="8" rx="4" fill="#0f4c5c"/>
            <rect x="45" y="38" width="190" height="55" rx="10" fill="#f8f9fa" stroke="#e9ecef"/>
            <rect x="58" y="52" width="65" height="28" rx="6" fill="#ffffff" stroke="#dee2e6"/>
            <text x="68" y="71" font-family="'Playfair Display', Georgia, serif" font-size="16" fill="#0f4c5c" font-weight="700">23°</text>
            <text x="105" y="71" font-family="'DM Sans', sans-serif" font-size="9" fill="#6b6b7b">C</text>
            <circle cx="220" cy="65" r="9" fill="#e07a5f" opacity="0.8">
                <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite"/>
            </circle>
            <rect x="45" y="105" width="190" height="10" rx="5" fill="#e9ecef"/>
            <rect x="45" y="122" width="160" height="4" rx="2" fill="#dee2e6"/>
            <rect x="45" y="130" width="175" height="4" rx="2" fill="#e9ecef"/>
            <rect x="45" y="138" width="145" height="4" rx="2" fill="#dee2e6"/>
            <rect x="45" y="146" width="120" height="3" rx="1.5" fill="#e9ecef"/>
        </svg>`
    };
    return svgs[type] || svgs.wall;
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const t = translations[currentLang]?.product || translations.ko.product;

    grid.innerHTML = productsData.map(product => {
        const badgeText = t[product.badge] || product.badge.toUpperCase();
        const desc = product.description[currentLang] || product.description.ko;
        const price = formatPrice(product.priceUSD, currentLang);

        return `
            <div class="product-card reveal" data-id="${product.id}">
                <div class="product-image">
                    ${getProductSVG(product.icon, product.id)}
                    <span class="product-badge">${badgeText}</span>
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category.toUpperCase()}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-desc">${desc}</p>
                    <div class="product-specs">
                        <div class="product-spec">
                            <svg viewBox="0 0 16 16" fill="none"><path d="M8 1V15M1 8H15" stroke="currentColor" stroke-width="1.5"/></svg>
                            ${product.specs.btu} ${t.btu}
                        </div>
                        <div class="product-spec">
                            <svg viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="14" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/></svg>
                            ${product.specs.area} ${t.area}
                        </div>
                        <div class="product-spec">
                            <svg viewBox="0 0 16 16" fill="none"><path d="M8 2C8 2 4 6 4 9C4 11.2 5.8 13 8 13C10.2 13 12 11.2 12 9C12 6 8 2 8 2Z" stroke="currentColor" stroke-width="1.5"/></svg>
                            ${product.specs.noise} ${t.noise}
                        </div>
                    </div>
                    <div class="product-footer">
                        <div class="product-price">${price}<span> ${t.from}</span></div>
                        <button class="product-btn" data-i18n="product.detail" onclick="openProductModal(${product.id})">${t.detail}</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    initReveal();
}

function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const t = translations[currentLang]?.product || translations.ko.product;
    const desc = product.description[currentLang] || product.description.ko;
    const longDesc = product.longDesc[currentLang] || product.longDesc.ko;
    const price = formatPrice(product.priceUSD, currentLang);
    const badgeText = t[product.badge] || product.badge.toUpperCase();

    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay active';
    modalOverlay.id = 'productModal';
    modalOverlay.innerHTML = `
        <div class="modal product-modal">
            <button class="modal-close" onclick="closeProductModal()">&times;</button>
            <div class="modal-visual">
                ${getProductSVG(product.icon, product.id)}
                <span class="modal-badge">${badgeText}</span>
            </div>
            <div class="modal-content">
                <div class="modal-category">${product.category.toUpperCase()}</div>
                <h2 class="modal-title">${product.name}</h2>
                <p class="modal-desc">${desc}</p>
                <p class="modal-longdesc">${longDesc}</p>

                <div class="modal-section">
                    <h4>${t.specs}</h4>
                    <div class="modal-specs-grid">
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">BTU</span>
                            <span class="modal-spec-value">${product.specs.btu}</span>
                        </div>
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">${t.area}</span>
                            <span class="modal-spec-value">${product.specs.area} m²</span>
                        </div>
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">${t.noise}</span>
                            <span class="modal-spec-value">${product.specs.noise} dB</span>
                        </div>
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">Power</span>
                            <span class="modal-spec-value">${product.specs.power}</span>
                        </div>
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">Efficiency</span>
                            <span class="modal-spec-value">${product.specs.efficiency}</span>
                        </div>
                        <div class="modal-spec-item">
                            <span class="modal-spec-label">Weight</span>
                            <span class="modal-spec-value">${product.specs.weight}</span>
                        </div>
                    </div>
                </div>

                <div class="modal-section">
                    <h4>${t.features}</h4>
                    <div class="modal-features">
                        ${product.features.map(f => `<span class="modal-feature-tag">${f}</span>`).join('')}
                    </div>
                </div>

                <div class="modal-section">
                    <h4>${t.colors}</h4>
                    <div class="modal-colors">
                        ${product.colors.map(c => `<span class="modal-color-dot" title="${c}" style="background: ${getColorHex(c)}"></span>`).join('')}
                    </div>
                </div>

                <div class="modal-price-row">
                    <div class="modal-price">${price}</div>
                    <button class="btn btn-primary" onclick="alert('Coming soon!')">${t.buy}</button>
                </div>

                <div class="modal-exchange-info">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    ${t.exchangeInfo}
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modalOverlay);
    document.body.style.overflow = 'hidden';

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeProductModal();
    });
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

function getColorHex(colorName) {
    const colors = {
        'White': '#ffffff',
        'Silver': '#c0c0c0',
        'Black': '#1a1a2e',
        'Champagne Gold': '#f7e7ce',
        'Midnight Black': '#0d0d0d',
        'Mint': '#98ff98'
    };
    return colors[colorName] || '#cccccc';
}

window.renderProducts = renderProducts;
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
