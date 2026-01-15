export const menuTemplate = [
    {
        id: 1,
        label: 'İmar, Ruhsat ve Denetim',
        slug: '/zoning-permit-inspection',
        order: 1,
        isModule: false,
        children: [
            {
                id: 101,
                label: 'Kontrol Paneli',
                slug: '/zoning-permit-inspection/dashboard',
                order: 1,
            },
            {
                id: 102,
                label: 'İmar Planı Hizmetleri',
                slug: '/zoning-permit-inspection/zoning-plan',
                order: 2,
                children: [
                    {
                        id: 10201,
                        label: 'İmar Planı Listesi',
                        slug: '/zoning-permit-inspection/zoning-plan/list',
                    },
                    {
                        id: 10202,
                        label: 'Yeni Plan Hazırla',
                        slug: '/zoning-permit-inspection/zoning-plan/new',
                    },
                    {
                        id: 10203,
                        label: 'Plan Tadilatı',
                        slug: '/zoning-permit-inspection/zoning-plan/amendment',
                    },
                    {
                        id: 10204,
                        label: 'Plan Onay Süreci',
                        slug: '/zoning-permit-inspection/zoning-plan/approval-process',
                    },
                    {
                        id: 10205,
                        label: 'Onay Bekleyenler',
                        slug: '/zoning-permit-inspection/zoning-plan/pending-approval',
                    },
                    {
                        id: 10206,
                        label: 'Onaylanan Planlar',
                        slug: '/zoning-permit-inspection/zoning-plan/approved',
                    },
                    {
                        id: 10207,
                        label: 'Plan Arşivi',
                        slug: '/zoning-permit-inspection/zoning-plan/archive',
                    },
                    {
                        id: 10208,
                        label: 'İtirazlar / Şikayetler',
                        slug: '/zoning-permit-inspection/zoning-plan/objections',
                    },
                ],
            },
            {
                id: 103,
                label: 'Yapı Ruhsat İşlemleri',
                slug: '/zoning-permit-inspection/building-permit',
                order: 3,
                children: [
                    {
                        id: 10301,
                        label: 'Ruhsat Başvuruları',
                        slug: '/zoning-permit-inspection/building-permit/applications',
                    },
                    {
                        id: 10302,
                        label: 'Yeni Ruhsat Başvurusu',
                        slug: '/zoning-permit-inspection/building-permit/new-application',
                    },
                    {
                        id: 10303,
                        label: 'Bekleyen Başvurular',
                        slug: '/zoning-permit-inspection/building-permit/pending',
                    },
                    {
                        id: 10304,
                        label: 'İnceleme Aşamasında',
                        slug: '/zoning-permit-inspection/building-permit/under-review',
                    },
                    {
                        id: 10305,
                        label: 'Onay Bekleyenler',
                        slug: '/zoning-permit-inspection/building-permit/pending-approval',
                    },
                    {
                        id: 10306,
                        label: 'Onaylanan Ruhsatlar',
                        slug: '/zoning-permit-inspection/building-permit/approved',
                    },
                    {
                        id: 10307,
                        label: 'Red Edilen Başvurular',
                        slug: '/zoning-permit-inspection/building-permit/rejected',
                    },
                    {
                        id: 10308,
                        label: 'Tadilat Ruhsatı',
                        slug: '/zoning-permit-inspection/building-permit/renovation',
                    },
                    {
                        id: 10309,
                        label: 'Ruhsat Yenileme',
                        slug: '/zoning-permit-inspection/building-permit/renewal',
                    },
                    {
                        id: 10310,
                        label: 'Ruhsat İptali',
                        slug: '/zoning-permit-inspection/building-permit/cancellation',
                    },
                ],
            },
            {
                id: 104,
                label: 'Yapı Kullanma İzni',
                slug: '/zoning-permit-inspection/occupancy-permit',
                order: 4,
                children: [
                    {
                        id: 10401,
                        label: 'İzin Başvuruları',
                        slug: '/zoning-permit-inspection/occupancy-permit/applications',
                    },
                    {
                        id: 10402,
                        label: 'Yeni İzin Başvurusu',
                        slug: '/zoning-permit-inspection/occupancy-permit/new-application',
                    },
                    {
                        id: 10403,
                        label: 'Bekleyen Başvurular',
                        slug: '/zoning-permit-inspection/occupancy-permit/pending',
                    },
                    {
                        id: 10404,
                        label: 'Teknik Kontrol Aşaması',
                        slug: '/zoning-permit-inspection/occupancy-permit/technical-control',
                    },
                    {
                        id: 10405,
                        label: 'Onay Bekleyenler',
                        slug: '/zoning-permit-inspection/occupancy-permit/pending-approval',
                    },
                    {
                        id: 10406,
                        label: 'Verilen İzinler',
                        slug: '/zoning-permit-inspection/occupancy-permit/issued',
                    },
                    {
                        id: 10407,
                        label: 'Red Edilen Başvurular',
                        slug: '/zoning-permit-inspection/occupancy-permit/rejected',
                    },
                    {
                        id: 10408,
                        label: 'İzin İptali',
                        slug: '/zoning-permit-inspection/occupancy-permit/cancellation',
                    },
                ],
            },
            {
                id: 105,
                label: 'Ruhsat ve Denetim Yönetimi',
                slug: '/zoning-permit-inspection/inspection-management',
                order: 5,
                children: [
                    {
                        id: 10501,
                        label: 'Denetim Planları',
                        slug: '/zoning-permit-inspection/inspection-management/plans',
                    },
                    {
                        id: 10502,
                        label: 'Yeni Denetim Planla',
                        slug: '/zoning-permit-inspection/inspection-management/new',
                    },
                    {
                        id: 10503,
                        label: 'Devam Eden Denetimler',
                        slug: '/zoning-permit-inspection/inspection-management/ongoing',
                    },
                    {
                        id: 10504,
                        label: 'Tamamlanan Denetimler',
                        slug: '/zoning-permit-inspection/inspection-management/completed',
                    },
                    {
                        id: 10505,
                        label: 'Denetim Raporları',
                        slug: '/zoning-permit-inspection/inspection-management/reports',
                    },
                    {
                        id: 10506,
                        label: 'İhlal Kayıtları',
                        slug: '/zoning-permit-inspection/inspection-management/violations',
                    },
                    {
                        id: 10507,
                        label: 'Ceza İşlemleri',
                        slug: '/zoning-permit-inspection/inspection-management/penalties',
                    },
                    {
                        id: 10508,
                        label: 'Mühürleme İşlemleri',
                        slug: '/zoning-permit-inspection/inspection-management/sealing',
                    },
                    {
                        id: 10509,
                        label: 'Dava Takip',
                        slug: '/zoning-permit-inspection/inspection-management/litigation',
                    },
                ],
            },
            {
                id: 106,
                label: 'Yıkım İşlemleri',
                slug: '/zoning-permit-inspection/demolition',
                order: 6,
                children: [
                    {
                        id: 10601,
                        label: 'Yıkım Talepleri',
                        slug: '/zoning-permit-inspection/demolition/requests',
                    },
                    {
                        id: 10602,
                        label: 'Yıkım Kararları',
                        slug: '/zoning-permit-inspection/demolition/decisions',
                    },
                    {
                        id: 10603,
                        label: 'Bekleyen Yıkımlar',
                        slug: '/zoning-permit-inspection/demolition/pending',
                    },
                    {
                        id: 10604,
                        label: 'Devam Eden Yıkımlar',
                        slug: '/zoning-permit-inspection/demolition/ongoing',
                    },
                    {
                        id: 10605,
                        label: 'Tamamlanan Yıkımlar',
                        slug: '/zoning-permit-inspection/demolition/completed',
                    },
                    {
                        id: 10606,
                        label: 'Enkaz Takibi',
                        slug: '/zoning-permit-inspection/demolition/debris-tracking',
                    },
                    {
                        id: 10607,
                        label: 'Maliyet Hesaplama',
                        slug: '/zoning-permit-inspection/demolition/cost-calculation',
                    },
                ],
            },
            {
                id: 107,
                label: 'Raporlar',
                slug: '/zoning-permit-inspection/reports',
                order: 7,
                children: [
                    {
                        id: 10701,
                        label: 'İmar Planı Raporları',
                        slug: '/zoning-permit-inspection/reports/zoning-plan',
                    },
                    {
                        id: 10702,
                        label: 'Ruhsat İstatistikleri',
                        slug: '/zoning-permit-inspection/reports/permit-statistics',
                    },
                    {
                        id: 10703,
                        label: 'İzin İstatistikleri',
                        slug: '/zoning-permit-inspection/reports/occupancy-statistics',
                    },
                    {
                        id: 10704,
                        label: 'Denetim Raporları',
                        slug: '/zoning-permit-inspection/reports/inspection',
                    },
                    {
                        id: 10705,
                        label: 'İhlal Raporları',
                        slug: '/zoning-permit-inspection/reports/violations',
                    },
                    {
                        id: 10706,
                        label: 'Yıkım Raporları',
                        slug: '/zoning-permit-inspection/reports/demolition',
                    },
                    {
                        id: 10707,
                        label: 'Mahalle Bazlı Analiz',
                        slug: '/zoning-permit-inspection/reports/district-analysis',
                    },
                    {
                        id: 10708,
                        label: 'Aylık/Yıllık Özet',
                        slug: '/zoning-permit-inspection/reports/summary',
                    },
                    {
                        id: 10709,
                        label: 'Özel Rapor Oluştur',
                        slug: '/zoning-permit-inspection/reports/custom',
                    },
                ],
            },
            {
                id: 108,
                label: 'Tanımlar',
                slug: '/zoning-permit-inspection/definitions',
                order: 8,
                children: [
                    {
                        id: 10801,
                        label: 'İmar Durumu Tanımları',
                        slug: '/zoning-permit-inspection/definitions/zoning-status',
                    },
                    {
                        id: 10802,
                        label: 'Ruhsat Türleri',
                        slug: '/zoning-permit-inspection/definitions/permit-types',
                    },
                    {
                        id: 10803,
                        label: 'İhlal Tipleri',
                        slug: '/zoning-permit-inspection/definitions/violation-types',
                    },
                    {
                        id: 10804,
                        label: 'Ceza Tarifeleri',
                        slug: '/zoning-permit-inspection/definitions/penalty-tariffs',
                    },
                    {
                        id: 10805,
                        label: 'Bölge/Mahalle Tanımları',
                        slug: '/zoning-permit-inspection/definitions/districts',
                    },
                    {
                        id: 10806,
                        label: 'Şablon Dökümanlar',
                        slug: '/zoning-permit-inspection/definitions/templates',
                    },
                ],
            },
            {
                id: 109,
                label: 'Ayarlar',
                slug: '/zoning-permit-inspection/settings',
                order: 9,
                children: [
                    {
                        id: 10901,
                        label: 'Onay Mekanizması',
                        slug: '/zoning-permit-inspection/settings/approval-mechanism',
                    },
                    {
                        id: 10902,
                        label: 'Bildirim Ayarları',
                        slug: '/zoning-permit-inspection/settings/notifications',
                    },
                    {
                        id: 10903,
                        label: 'Yetki Matrisi',
                        slug: '/zoning-permit-inspection/settings/authorization-matrix',
                    },
                    {
                        id: 10904,
                        label: 'Entegrasyon Ayarları',
                        slug: '/zoning-permit-inspection/settings/integrations',
                    },
                ],
            },
        ],
    },
    {
        id: 2,
        label: 'Fen İşleri ve Altyapı',
        slug: '/public-works-infrastructure',
        order: 2,
        isModule: false,
        children: [
            {
                id: 201,
                label: 'Kontrol Paneli',
                slug: '/public-works-infrastructure/dashboard',
                order: 1,
            },
            {
                id: 202,
                label: 'Karayolu Yapım ve Bakım',
                slug: '/public-works-infrastructure/road-construction',
                order: 2,
                children: [
                    {
                        id: 20201,
                        label: 'Proje Listesi',
                        slug: '/public-works-infrastructure/road-construction/project-list',
                    },
                    {
                        id: 20202,
                        label: 'Yeni Proje Ekle',
                        slug: '/public-works-infrastructure/road-construction/new-project',
                    },
                    {
                        id: 20203,
                        label: 'Planlanan Projeler',
                        slug: '/public-works-infrastructure/road-construction/planned',
                    },
                    {
                        id: 20204,
                        label: 'Devam Eden Projeler',
                        slug: '/public-works-infrastructure/road-construction/ongoing',
                    },
                    {
                        id: 20205,
                        label: 'Tamamlanan Projeler',
                        slug: '/public-works-infrastructure/road-construction/completed',
                    },
                    {
                        id: 20206,
                        label: 'İptal Edilen Projeler',
                        slug: '/public-works-infrastructure/road-construction/cancelled',
                    },
                    {
                        id: 20207,
                        label: 'Bakım Talepleri',
                        slug: '/public-works-infrastructure/road-construction/maintenance-requests',
                    },
                    {
                        id: 20208,
                        label: 'Acil Bakım Talepleri',
                        slug: '/public-works-infrastructure/road-construction/urgent-maintenance',
                    },
                    {
                        id: 20209,
                        label: 'Bakım Planlaması',
                        slug: '/public-works-infrastructure/road-construction/maintenance-planning',
                    },
                    {
                        id: 20210,
                        label: 'Asfalt Programı',
                        slug: '/public-works-infrastructure/road-construction/asphalt-program',
                    },
                    {
                        id: 20211,
                        label: 'Kaldırım Onarımları',
                        slug: '/public-works-infrastructure/road-construction/sidewalk-repairs',
                    },
                    {
                        id: 20212,
                        label: 'Yol Çizgi Çalışmaları',
                        slug: '/public-works-infrastructure/road-construction/road-marking',
                    },
                ],
            },
            {
                id: 203,
                label: 'Altyapı Hizmetleri',
                slug: '/public-works-infrastructure/infrastructure-services',
                order: 3,
                children: [
                    {
                        id: 20301,
                        label: 'Altyapı Projeleri',
                        slug: '/public-works-infrastructure/infrastructure-services/projects',
                    },
                    {
                        id: 20302,
                        label: 'Yeni Proje Ekle',
                        slug: '/public-works-infrastructure/infrastructure-services/new-project',
                    },
                    {
                        id: 20303,
                        label: 'Kanalizasyon İşleri',
                        slug: '/public-works-infrastructure/infrastructure-services/sewerage',
                    },
                    {
                        id: 20304,
                        label: 'Su Hattı Döşeme',
                        slug: '/public-works-infrastructure/infrastructure-services/water-line',
                    },
                    {
                        id: 20305,
                        label: 'Doğalgaz Altyapısı',
                        slug: '/public-works-infrastructure/infrastructure-services/natural-gas',
                    },
                    {
                        id: 20306,
                        label: 'Elektrik Altyapısı',
                        slug: '/public-works-infrastructure/infrastructure-services/electricity',
                    },
                    {
                        id: 20307,
                        label: 'Fiber Optik Altyapı',
                        slug: '/public-works-infrastructure/infrastructure-services/fiber-optic',
                    },
                    {
                        id: 20308,
                        label: 'Kazı Ruhsatları',
                        slug: '/public-works-infrastructure/infrastructure-services/excavation-permits',
                    },
                    {
                        id: 20309,
                        label: 'Restorasyon İşleri',
                        slug: '/public-works-infrastructure/infrastructure-services/restoration',
                    },
                    {
                        id: 20310,
                        label: 'Hasar Kayıtları',
                        slug: '/public-works-infrastructure/infrastructure-services/damage-records',
                    },
                ],
            },
            {
                id: 204,
                label: 'Köprü ve Menfez',
                slug: '/public-works-infrastructure/bridge-culvert',
                order: 4,
                children: [
                    {
                        id: 20401,
                        label: 'Köprü/Menfez Envanteri',
                        slug: '/public-works-infrastructure/bridge-culvert/inventory',
                    },
                    {
                        id: 20402,
                        label: 'Yeni Kayıt Ekle',
                        slug: '/public-works-infrastructure/bridge-culvert/new-record',
                    },
                    {
                        id: 20403,
                        label: 'Yapım Projeleri',
                        slug: '/public-works-infrastructure/bridge-culvert/construction-projects',
                    },
                    {
                        id: 20404,
                        label: 'Periyodik Bakımlar',
                        slug: '/public-works-infrastructure/bridge-culvert/periodic-maintenance',
                    },
                    {
                        id: 20405,
                        label: 'Bakım Planlaması',
                        slug: '/public-works-infrastructure/bridge-culvert/maintenance-planning',
                    },
                    {
                        id: 20406,
                        label: 'Hasar Tespit',
                        slug: '/public-works-infrastructure/bridge-culvert/damage-detection',
                    },
                    {
                        id: 20407,
                        label: 'Onarım İşleri',
                        slug: '/public-works-infrastructure/bridge-culvert/repair-works',
                    },
                    {
                        id: 20408,
                        label: 'Teknik Raporlar',
                        slug: '/public-works-infrastructure/bridge-culvert/technical-reports',
                    },
                ],
            },
            {
                id: 205,
                label: 'İnşaat ve Yapılar',
                slug: '/public-works-infrastructure/construction-buildings',
                order: 5,
                children: [
                    {
                        id: 20501,
                        label: 'Bina Yapım İşleri',
                        slug: '/public-works-infrastructure/construction-buildings/building-construction',
                    },
                    {
                        id: 20502,
                        label: 'Tadilat İşleri',
                        slug: '/public-works-infrastructure/construction-buildings/renovation',
                    },
                    {
                        id: 20503,
                        label: 'Park ve Bahçe Yapıları',
                        slug: '/public-works-infrastructure/construction-buildings/park-garden-structures',
                    },
                    {
                        id: 20504,
                        label: 'Spor Tesisi Yapımı',
                        slug: '/public-works-infrastructure/construction-buildings/sports-facility',
                    },
                    {
                        id: 20505,
                        label: 'Çocuk Oyun Alanları',
                        slug: '/public-works-infrastructure/construction-buildings/playgrounds',
                    },
                    {
                        id: 20506,
                        label: 'Duvar Yapım/Onarım',
                        slug: '/public-works-infrastructure/construction-buildings/wall-construction',
                    },
                    {
                        id: 20507,
                        label: 'Çeşme/Havuz Yapımı',
                        slug: '/public-works-infrastructure/construction-buildings/fountain-pool',
                    },
                ],
            },
            {
                id: 206,
                label: 'Proje Takip',
                slug: '/public-works-infrastructure/project-tracking',
                order: 6,
                children: [
                    {
                        id: 20601,
                        label: 'Tüm Projeler',
                        slug: '/public-works-infrastructure/project-tracking/all-projects',
                    },
                    {
                        id: 20602,
                        label: 'İhale Aşamasında',
                        slug: '/public-works-infrastructure/project-tracking/tender-stage',
                    },
                    {
                        id: 20603,
                        label: 'İnşaat Aşamasında',
                        slug: '/public-works-infrastructure/project-tracking/construction-stage',
                    },
                    {
                        id: 20604,
                        label: 'İlerleme Takibi',
                        slug: '/public-works-infrastructure/project-tracking/progress-tracking',
                    },
                    {
                        id: 20605,
                        label: 'Hakediş İşlemleri',
                        slug: '/public-works-infrastructure/project-tracking/payment-certificate',
                    },
                    {
                        id: 20606,
                        label: 'Geçici Kabul',
                        slug: '/public-works-infrastructure/project-tracking/provisional-acceptance',
                    },
                    {
                        id: 20607,
                        label: 'Kesin Kabul',
                        slug: '/public-works-infrastructure/project-tracking/final-acceptance',
                    },
                    {
                        id: 20608,
                        label: 'Arşiv',
                        slug: '/public-works-infrastructure/project-tracking/archive',
                    },
                ],
            },
            {
                id: 207,
                label: 'Maliyet Yönetimi',
                slug: '/public-works-infrastructure/cost-management',
                order: 7,
                children: [
                    {
                        id: 20701,
                        label: 'Proje Bütçeleri',
                        slug: '/public-works-infrastructure/cost-management/project-budgets',
                    },
                    {
                        id: 20702,
                        label: 'Harcama Takibi',
                        slug: '/public-works-infrastructure/cost-management/expense-tracking',
                    },
                    {
                        id: 20703,
                        label: 'Hakediş Ödemeleri',
                        slug: '/public-works-infrastructure/cost-management/payment-certificates',
                    },
                    {
                        id: 20704,
                        label: 'Malzeme Alımları',
                        slug: '/public-works-infrastructure/cost-management/material-purchases',
                    },
                    {
                        id: 20705,
                        label: 'İşçilik Maliyetleri',
                        slug: '/public-works-infrastructure/cost-management/labor-costs',
                    },
                    {
                        id: 20706,
                        label: 'Maliyet Analizi',
                        slug: '/public-works-infrastructure/cost-management/cost-analysis',
                    },
                ],
            },
            {
                id: 208,
                label: 'Ekip ve Ekipman',
                slug: '/public-works-infrastructure/team-equipment',
                order: 8,
                children: [
                    {
                        id: 20801,
                        label: 'Ekip Yönetimi',
                        slug: '/public-works-infrastructure/team-equipment/team-management',
                    },
                    {
                        id: 20802,
                        label: 'Vardiya Planlaması',
                        slug: '/public-works-infrastructure/team-equipment/shift-planning',
                    },
                    {
                        id: 20803,
                        label: 'İş Makinesi Envanteri',
                        slug: '/public-works-infrastructure/team-equipment/machinery-inventory',
                    },
                    {
                        id: 20804,
                        label: 'Araç Atama',
                        slug: '/public-works-infrastructure/team-equipment/vehicle-assignment',
                    },
                    {
                        id: 20805,
                        label: 'Ekipman Bakımı',
                        slug: '/public-works-infrastructure/team-equipment/equipment-maintenance',
                    },
                    {
                        id: 20806,
                        label: 'Yakıt Takibi',
                        slug: '/public-works-infrastructure/team-equipment/fuel-tracking',
                    },
                ],
            },
            {
                id: 209,
                label: 'Raporlar',
                slug: '/public-works-infrastructure/reports',
                order: 9,
                children: [
                    {
                        id: 20901,
                        label: 'Proje İstatistikleri',
                        slug: '/public-works-infrastructure/reports/project-statistics',
                    },
                    {
                        id: 20902,
                        label: 'Bakım Raporları',
                        slug: '/public-works-infrastructure/reports/maintenance',
                    },
                    {
                        id: 20903,
                        label: 'Maliyet Raporları',
                        slug: '/public-works-infrastructure/reports/cost',
                    },
                    {
                        id: 20904,
                        label: 'Ekip Performansı',
                        slug: '/public-works-infrastructure/reports/team-performance',
                    },
                    {
                        id: 20905,
                        label: 'Malzeme Tüketimi',
                        slug: '/public-works-infrastructure/reports/material-consumption',
                    },
                    {
                        id: 20906,
                        label: 'Bölge Bazlı Analiz',
                        slug: '/public-works-infrastructure/reports/regional-analysis',
                    },
                    {
                        id: 20907,
                        label: 'Aylık/Yıllık Özet',
                        slug: '/public-works-infrastructure/reports/summary',
                    },
                    {
                        id: 20908,
                        label: 'Özel Rapor Oluştur',
                        slug: '/public-works-infrastructure/reports/custom',
                    },
                ],
            },
            {
                id: 210,
                label: 'Tanımlar',
                slug: '/public-works-infrastructure/definitions',
                order: 10,
                children: [
                    {
                        id: 21001,
                        label: 'Proje Tipleri',
                        slug: '/public-works-infrastructure/definitions/project-types',
                    },
                    {
                        id: 21002,
                        label: 'Malzeme Listesi',
                        slug: '/public-works-infrastructure/definitions/material-list',
                    },
                    {
                        id: 21003,
                        label: 'İş Kalemleri',
                        slug: '/public-works-infrastructure/definitions/work-items',
                    },
                    {
                        id: 21004,
                        label: 'Birim Fiyatlar',
                        slug: '/public-works-infrastructure/definitions/unit-prices',
                    },
                    {
                        id: 21005,
                        label: 'Yüklenici Firmalar',
                        slug: '/public-works-infrastructure/definitions/contractors',
                    },
                    {
                        id: 21006,
                        label: 'Teknik Şartnameler',
                        slug: '/public-works-infrastructure/definitions/technical-specifications',
                    },
                ],
            },
            {
                id: 211,
                label: 'Ayarlar',
                slug: '/public-works-infrastructure/settings',
                order: 11,
                children: [
                    {
                        id: 21101,
                        label: 'Onay Mekanizması',
                        slug: '/public-works-infrastructure/settings/approval-mechanism',
                    },
                    {
                        id: 21102,
                        label: 'Bildirim Ayarları',
                        slug: '/public-works-infrastructure/settings/notifications',
                    },
                    {
                        id: 21103,
                        label: 'Yetki Matrisi',
                        slug: '/public-works-infrastructure/settings/authorization-matrix',
                    },
                    {
                        id: 21104,
                        label: 'Entegrasyon Ayarları',
                        slug: '/public-works-infrastructure/settings/integrations',
                    },
                ],
            },
        ],
    },
    {
        id: 3,
        label: 'Çevre ve Park Hizmetleri',
        slug: '/environmental-park-services',
        order: 3,
        isModule: false,
        children: [
            {
                id: 301,
                label: 'Kontrol Paneli',
                slug: '/environmental-park-services/dashboard',
                order: 1,
            },
            {
                id: 302,
                label: 'Atık Toplama Hizmetleri',
                slug: '/environmental-park-services/waste-collection',
                order: 2,
                children: [
                    {
                        id: 30201,
                        label: 'Günlük Rota Planları',
                        slug: '/environmental-park-services/waste-collection/daily-routes',
                    },
                    {
                        id: 30202,
                        label: 'Yeni Rota Oluştur',
                        slug: '/environmental-park-services/waste-collection/new-route',
                    },
                    {
                        id: 30203,
                        label: 'Aktif Rotalar',
                        slug: '/environmental-park-services/waste-collection/active-routes',
                    },
                    {
                        id: 30204,
                        label: 'Rota Geçmişi',
                        slug: '/environmental-park-services/waste-collection/route-history',
                    },
                    {
                        id: 30205,
                        label: 'Araç Takip (Canlı)',
                        slug: '/environmental-park-services/waste-collection/live-tracking',
                    },
                    {
                        id: 30206,
                        label: 'Vardiya Yönetimi',
                        slug: '/environmental-park-services/waste-collection/shift-management',
                    },
                    {
                        id: 30207,
                        label: 'Personel Ataması',
                        slug: '/environmental-park-services/waste-collection/staff-assignment',
                    },
                    {
                        id: 30208,
                        label: 'Araç Bakım Takibi',
                        slug: '/environmental-park-services/waste-collection/vehicle-maintenance',
                    },
                    {
                        id: 30209,
                        label: 'Yakıt Tüketimi',
                        slug: '/environmental-park-services/waste-collection/fuel-consumption',
                    },
                    {
                        id: 30210,
                        label: 'Atık Miktarı Kayıt',
                        slug: '/environmental-park-services/waste-collection/waste-amount-record',
                    },
                    {
                        id: 30211,
                        label: 'Şikayet Yönetimi',
                        slug: '/environmental-park-services/waste-collection/complaint-management',
                    },
                    {
                        id: 30212,
                        label: 'Eksik Toplama Kayıtları',
                        slug: '/environmental-park-services/waste-collection/missed-collections',
                    },
                    {
                        id: 30213,
                        label: 'Acil Müdahale Kayıtları',
                        slug: '/environmental-park-services/waste-collection/emergency-interventions',
                    },
                ],
            },
            {
                id: 303,
                label: 'Geri Dönüşüm',
                slug: '/environmental-park-services/recycling',
                order: 3,
                children: [
                    {
                        id: 30301,
                        label: 'Geri Dönüşüm Noktaları',
                        slug: '/environmental-park-services/recycling/points',
                    },
                    {
                        id: 30302,
                        label: 'Yeni Nokta Ekle',
                        slug: '/environmental-park-services/recycling/new-point',
                    },
                    {
                        id: 30303,
                        label: 'Toplama Planı',
                        slug: '/environmental-park-services/recycling/collection-plan',
                    },
                    {
                        id: 30304,
                        label: 'Malzeme Miktarları',
                        slug: '/environmental-park-services/recycling/material-amounts',
                    },
                    {
                        id: 30305,
                        label: 'Satış/Gelir Takibi',
                        slug: '/environmental-park-services/recycling/sales-income-tracking',
                    },
                    {
                        id: 30306,
                        label: 'İstatistikler',
                        slug: '/environmental-park-services/recycling/statistics',
                    },
                ],
            },
            {
                id: 304,
                label: 'Yeşil Alan Yapım ve Bakım',
                slug: '/environmental-park-services/green-area',
                order: 4,
                children: [
                    {
                        id: 30401,
                        label: 'Park Envanteri',
                        slug: '/environmental-park-services/green-area/park-inventory',
                    },
                    {
                        id: 30402,
                        label: 'Yeni Park Ekle',
                        slug: '/environmental-park-services/green-area/new-park',
                    },
                    {
                        id: 30403,
                        label: 'Yeşil Alan Projeleri',
                        slug: '/environmental-park-services/green-area/projects',
                    },
                    {
                        id: 30404,
                        label: 'Peyzaj Çalışmaları',
                        slug: '/environmental-park-services/green-area/landscaping',
                    },
                    {
                        id: 30405,
                        label: 'Bakım Planlaması',
                        slug: '/environmental-park-services/green-area/maintenance-planning',
                    },
                    {
                        id: 30406,
                        label: 'Bakım Takvimleri',
                        slug: '/environmental-park-services/green-area/maintenance-calendars',
                    },
                    {
                        id: 30407,
                        label: 'Sulama Sistemleri',
                        slug: '/environmental-park-services/green-area/irrigation-systems',
                    },
                    {
                        id: 30408,
                        label: 'Çim Biçme Planı',
                        slug: '/environmental-park-services/green-area/lawn-mowing-plan',
                    },
                    {
                        id: 30409,
                        label: 'Budama Çalışmaları',
                        slug: '/environmental-park-services/green-area/pruning-works',
                    },
                    {
                        id: 30410,
                        label: 'Ağaç Dikim',
                        slug: '/environmental-park-services/green-area/tree-planting',
                    },
                    {
                        id: 30411,
                        label: 'Ağaç Kesim/Budama İzinleri',
                        slug: '/environmental-park-services/green-area/tree-cutting-permits',
                    },
                    {
                        id: 30412,
                        label: 'Ağaç Envanteri',
                        slug: '/environmental-park-services/green-area/tree-inventory',
                    },
                    {
                        id: 30413,
                        label: 'Çiçek Dikim',
                        slug: '/environmental-park-services/green-area/flower-planting',
                    },
                    {
                        id: 30414,
                        label: 'Mevsimlik Düzenlemeler',
                        slug: '/environmental-park-services/green-area/seasonal-arrangements',
                    },
                    {
                        id: 30415,
                        label: 'Park Mobilyaları',
                        slug: '/environmental-park-services/green-area/park-furniture',
                    },
                ],
            },
            {
                id: 305,
                label: 'Spor Alanı Yapım ve Bakım',
                slug: '/environmental-park-services/sports-area',
                order: 5,
                children: [
                    {
                        id: 30501,
                        label: 'Spor Alanı Envanteri',
                        slug: '/environmental-park-services/sports-area/inventory',
                    },
                    {
                        id: 30502,
                        label: 'Yeni Alan Ekle',
                        slug: '/environmental-park-services/sports-area/new-area',
                    },
                    {
                        id: 30503,
                        label: 'Saha Yapım Projeleri',
                        slug: '/environmental-park-services/sports-area/construction-projects',
                    },
                    {
                        id: 30504,
                        label: 'Bakım Planlaması',
                        slug: '/environmental-park-services/sports-area/maintenance-planning',
                    },
                    {
                        id: 30505,
                        label: 'Zemin Bakımı',
                        slug: '/environmental-park-services/sports-area/ground-maintenance',
                    },
                    {
                        id: 30506,
                        label: 'Donatı Kontrolü',
                        slug: '/environmental-park-services/sports-area/equipment-control',
                    },
                    {
                        id: 30507,
                        label: 'Aydınlatma Bakımı',
                        slug: '/environmental-park-services/sports-area/lighting-maintenance',
                    },
                    {
                        id: 30508,
                        label: 'Hasar Kayıtları',
                        slug: '/environmental-park-services/sports-area/damage-records',
                    },
                    {
                        id: 30509,
                        label: 'Onarım İşleri',
                        slug: '/environmental-park-services/sports-area/repair-works',
                    },
                    {
                        id: 30510,
                        label: 'Rezervasyon Sistemi',
                        slug: '/environmental-park-services/sports-area/reservation-system',
                    },
                    {
                        id: 30511,
                        label: 'Kullanım İstatistikleri',
                        slug: '/environmental-park-services/sports-area/usage-statistics',
                    },
                ],
            },
            {
                id: 306,
                label: 'Park ve Bahçe Ekipmanları',
                slug: '/environmental-park-services/equipment',
                order: 6,
                children: [
                    {
                        id: 30601,
                        label: 'Ekipman Envanteri',
                        slug: '/environmental-park-services/equipment/inventory',
                    },
                    {
                        id: 30602,
                        label: 'Bank/Oturma Grupları',
                        slug: '/environmental-park-services/equipment/benches',
                    },
                    {
                        id: 30603,
                        label: 'Çöp Kutuları',
                        slug: '/environmental-park-services/equipment/trash-bins',
                    },
                    {
                        id: 30604,
                        label: 'Aydınlatma Direkleri',
                        slug: '/environmental-park-services/equipment/lighting-poles',
                    },
                    {
                        id: 30605,
                        label: 'Çocuk Oyun Grupları',
                        slug: '/environmental-park-services/equipment/playgrounds',
                    },
                    {
                        id: 30606,
                        label: 'Fitness Aletleri',
                        slug: '/environmental-park-services/equipment/fitness-equipment',
                    },
                    {
                        id: 30607,
                        label: 'Çeşmeler',
                        slug: '/environmental-park-services/equipment/fountains',
                    },
                    {
                        id: 30608,
                        label: 'WC/Lavabo',
                        slug: '/environmental-park-services/equipment/restrooms',
                    },
                    {
                        id: 30609,
                        label: 'Pergola/Gölgelik',
                        slug: '/environmental-park-services/equipment/pergolas',
                    },
                    {
                        id: 30610,
                        label: 'Hasar Kayıtları',
                        slug: '/environmental-park-services/equipment/damage-records',
                    },
                    {
                        id: 30611,
                        label: 'Onarım/Yenileme',
                        slug: '/environmental-park-services/equipment/repair-renewal',
                    },
                ],
            },
            {
                id: 307,
                label: 'Çevre Sağlığı',
                slug: '/environmental-park-services/environmental-health',
                order: 7,
                children: [
                    {
                        id: 30701,
                        label: 'İlaçlama Programı',
                        slug: '/environmental-park-services/environmental-health/spraying-program',
                    },
                    {
                        id: 30702,
                        label: 'Haşere Kontrolü',
                        slug: '/environmental-park-services/environmental-health/pest-control',
                    },
                    {
                        id: 30703,
                        label: 'Fare/Kemirgen Mücadelesi',
                        slug: '/environmental-park-services/environmental-health/rodent-control',
                    },
                    {
                        id: 30704,
                        label: 'Sivrisinek Kontrolü',
                        slug: '/environmental-park-services/environmental-health/mosquito-control',
                    },
                    {
                        id: 30705,
                        label: 'Dezenfeksiyon İşleri',
                        slug: '/environmental-park-services/environmental-health/disinfection',
                    },
                    {
                        id: 30706,
                        label: 'Şikayet Takibi',
                        slug: '/environmental-park-services/environmental-health/complaint-tracking',
                    },
                    {
                        id: 30707,
                        label: 'Sezonluk Çalışmalar',
                        slug: '/environmental-park-services/environmental-health/seasonal-works',
                    },
                ],
            },
            {
                id: 308,
                label: 'Hayvan Bakım ve Koruma',
                slug: '/environmental-park-services/animal-care',
                order: 8,
                children: [
                    {
                        id: 30801,
                        label: 'Sokak Hayvanları',
                        slug: '/environmental-park-services/animal-care/street-animals',
                    },
                    {
                        id: 30802,
                        label: 'Kısırlaştırma Kayıtları',
                        slug: '/environmental-park-services/animal-care/sterilization-records',
                    },
                    {
                        id: 30803,
                        label: 'Aşılama Kayıtları',
                        slug: '/environmental-park-services/animal-care/vaccination-records',
                    },
                    {
                        id: 30804,
                        label: 'Barınak Yönetimi',
                        slug: '/environmental-park-services/animal-care/shelter-management',
                    },
                    {
                        id: 30805,
                        label: 'Mama İkmal',
                        slug: '/environmental-park-services/animal-care/food-supply',
                    },
                    {
                        id: 30806,
                        label: 'Veteriner Kontrolleri',
                        slug: '/environmental-park-services/animal-care/veterinary-checks',
                    },
                    {
                        id: 30807,
                        label: 'Sahiplendirme',
                        slug: '/environmental-park-services/animal-care/adoption',
                    },
                    {
                        id: 30808,
                        label: 'Acil Müdahaleler',
                        slug: '/environmental-park-services/animal-care/emergency-interventions',
                    },
                ],
            },
            {
                id: 309,
                label: 'Şikayet ve Talep Yönetimi',
                slug: '/environmental-park-services/complaint-request',
                order: 9,
                children: [
                    {
                        id: 30901,
                        label: 'Tüm Şikayetler',
                        slug: '/environmental-park-services/complaint-request/all',
                    },
                    {
                        id: 30902,
                        label: 'Yeni Şikayet Kaydı',
                        slug: '/environmental-park-services/complaint-request/new',
                    },
                    {
                        id: 30903,
                        label: 'Bekleyen Şikayetler',
                        slug: '/environmental-park-services/complaint-request/pending',
                    },
                    {
                        id: 30904,
                        label: 'İşlemde Olanlar',
                        slug: '/environmental-park-services/complaint-request/in-progress',
                    },
                    {
                        id: 30905,
                        label: 'Tamamlanan Şikayetler',
                        slug: '/environmental-park-services/complaint-request/completed',
                    },
                    {
                        id: 30906,
                        label: 'Kategoriye Göre Şikayetler',
                        slug: '/environmental-park-services/complaint-request/by-category',
                    },
                    {
                        id: 30907,
                        label: 'Vatandaş Talepleri',
                        slug: '/environmental-park-services/complaint-request/citizen-requests',
                    },
                ],
            },
            {
                id: 310,
                label: 'Raporlar',
                slug: '/environmental-park-services/reports',
                order: 10,
                children: [
                    {
                        id: 31001,
                        label: 'Atık Toplama Raporları',
                        slug: '/environmental-park-services/reports/waste-collection',
                    },
                    {
                        id: 31002,
                        label: 'Geri Dönüşüm İstatistikleri',
                        slug: '/environmental-park-services/reports/recycling-statistics',
                    },
                    {
                        id: 31003,
                        label: 'Park Bakım Raporları',
                        slug: '/environmental-park-services/reports/park-maintenance',
                    },
                    {
                        id: 31004,
                        label: 'Spor Alanı Raporları',
                        slug: '/environmental-park-services/reports/sports-area',
                    },
                    {
                        id: 31005,
                        label: 'İlaçlama Raporları',
                        slug: '/environmental-park-services/reports/spraying',
                    },
                    {
                        id: 31006,
                        label: 'Şikayet Raporları',
                        slug: '/environmental-park-services/reports/complaints',
                    },
                    {
                        id: 31007,
                        label: 'Maliyet Analizi',
                        slug: '/environmental-park-services/reports/cost-analysis',
                    },
                    {
                        id: 31008,
                        label: 'Bölge Bazlı Analiz',
                        slug: '/environmental-park-services/reports/regional-analysis',
                    },
                    {
                        id: 31009,
                        label: 'Özel Rapor Oluştur',
                        slug: '/environmental-park-services/reports/custom',
                    },
                ],
            },
            {
                id: 311,
                label: 'Tanımlar',
                slug: '/environmental-park-services/definitions',
                order: 11,
                children: [
                    {
                        id: 31101,
                        label: 'Rota Tanımları',
                        slug: '/environmental-park-services/definitions/routes',
                    },
                    {
                        id: 31102,
                        label: 'Park Kategorileri',
                        slug: '/environmental-park-services/definitions/park-categories',
                    },
                    {
                        id: 31103,
                        label: 'Bitki Türleri',
                        slug: '/environmental-park-services/definitions/plant-types',
                    },
                    {
                        id: 31104,
                        label: 'Ekipman Tipleri',
                        slug: '/environmental-park-services/definitions/equipment-types',
                    },
                    {
                        id: 31105,
                        label: 'İlaç/Kimyasal Listesi',
                        slug: '/environmental-park-services/definitions/chemicals',
                    },
                    {
                        id: 31106,
                        label: 'Malzeme Tanımları',
                        slug: '/environmental-park-services/definitions/materials',
                    },
                    {
                        id: 31107,
                        label: 'Şablon Formlar',
                        slug: '/environmental-park-services/definitions/templates',
                    },
                ],
            },
            {
                id: 312,
                label: 'Ayarlar',
                slug: '/environmental-park-services/settings',
                order: 12,
                children: [
                    {
                        id: 31201,
                        label: 'Rota Ayarları',
                        slug: '/environmental-park-services/settings/route-settings',
                    },
                    {
                        id: 31202,
                        label: 'Bildirim Ayarları',
                        slug: '/environmental-park-services/settings/notifications',
                    },
                    {
                        id: 31203,
                        label: 'Harita Entegrasyonu',
                        slug: '/environmental-park-services/settings/map-integration',
                    },
                    {
                        id: 31204,
                        label: 'Yetki Matrisi',
                        slug: '/environmental-park-services/settings/authorization-matrix',
                    },
                    {
                        id: 31205,
                        label: 'Mobil Uygulama Ayarları',
                        slug: '/environmental-park-services/settings/mobile-app',
                    },
                ],
            },
        ],
    },
    {
        id: 4,
        label: 'Kültür ve Sosyal Destek',
        slug: '/culture-social-support',
        order: 4,
        isModule: false,
        children: [
            {
                id: 401,
                label: 'Kontrol Paneli',
                slug: '/culture-social-support/dashboard',
                order: 1,
            },
            {
                id: 402,
                label: 'Sosyal Yardım Hizmeti',
                slug: '/culture-social-support/social-aid',
                order: 2,
                children: [
                    {
                        id: 40201,
                        label: 'Kontrol Paneli',
                        slug: '/culture-social-support/social-aid/dashboard',
                    },
                    {
                        id: 40202,
                        label: 'Başvuru Yönetimi',
                        slug: '/culture-social-support/social-aid/application',
                        children: [
                            {
                                id: 4020201,
                                label: 'Başvuru Listesi',
                                slug: '/culture-social-support/social-aid/application/list',
                            },
                            {
                                id: 4020203,
                                label: 'Bekleyen Başvurular',
                                slug: '/culture-social-support/social-aid/application/pending',
                            },
                            {
                                id: 4020204,
                                label: 'İşlemdeki Başvurular',
                                slug: '/culture-social-support/social-aid/application/in-progress',
                            },
                            {
                                id: 4020205,
                                label: 'Tamamlanan Başvurular',
                                slug: '/culture-social-support/social-aid/application/completed',
                            },
                            {
                                id: 4020205,
                                label: 'Onaylanan Başvurular',
                                slug: '/culture-social-support/social-aid/application/approved',
                            },
                            {
                                id: 4020206,
                                label: 'Red Edilen Başvurular',
                                slug: '/culture-social-support/social-aid/application/rejected',
                            },
                            {
                                id: 4020206,
                                label: 'İptal Edilen Başvurular',
                                slug: '/culture-social-support/social-aid/application/canceled',
                            },
                        ],
                    },
                    {
                        id: 40203,
                        label: 'Sosyal İnceleme',
                        slug: '/culture-social-support/social-aid/social-inspection',
                        children: [
                            {
                                id: 4020301,
                                label: 'İnceleme Listesi',
                                slug: '/culture-social-support/social-aid/social-inspection/list',
                            },
                            {
                                id: 4020302,
                                label: 'Atama Bekleyenler',
                                slug: '/culture-social-support/social-aid/social-inspection/pending-assignment',
                            },
                            {
                                id: 4020303,
                                label: 'İncelemede Olanlar',
                                slug: '/culture-social-support/social-aid/social-inspection/under-inspection',
                            },
                            {
                                id: 4020304,
                                label: 'Tamamlanan İncelemeler',
                                slug: '/culture-social-support/social-aid/social-inspection/completed',
                            },
                            {
                                id: 4020305,
                                label: 'İnceleme Raporu Ekle',
                                slug: '/culture-social-support/social-aid/social-inspection/add-report',
                            },
                        ],
                    },
                    {
                        id: 40204,
                        label: 'Onay Süreçleri',
                        slug: '/culture-social-support/social-aid/approval',
                        children: [
                            {
                                id: 4020401,
                                label: 'Onay Bekleyen İşlemler',
                                slug: '/culture-social-support/social-aid/approval/pending',
                            },
                            {
                                id: 4020402,
                                label: 'Müdür Onayı Bekleyenler',
                                slug: '/culture-social-support/social-aid/approval/manager',
                            },
                            {
                                id: 4020403,
                                label: 'Mali İşler Onayı Bekleyenler',
                                slug: '/culture-social-support/social-aid/approval/financial',
                            },
                            {
                                id: 4020404,
                                label: 'Başkan Onayı Bekleyenler',
                                slug: '/culture-social-support/social-aid/approval/mayor',
                            },
                            {
                                id: 4020405,
                                label: 'Onayladıklarım',
                                slug: '/culture-social-support/social-aid/approval/my-approved',
                            },
                            {
                                id: 4020406,
                                label: 'Reddettiklerim',
                                slug: '/culture-social-support/social-aid/approval/my-rejected',
                            },
                        ],
                    },
                    {
                        id: 40205,
                        label: 'Yardım Dağıtım',
                        slug: '/culture-social-support/social-aid/distribution',
                        children: [
                            {
                                id: 4020501,
                                label: 'Dağıtım Listesi',
                                slug: '/culture-social-support/social-aid/distribution/list',
                            },
                            {
                                id: 4020502,
                                label: 'Hazırlanıyor',
                                slug: '/culture-social-support/social-aid/distribution/preparing',
                            },
                            {
                                id: 4020503,
                                label: 'Dağıtımda',
                                slug: '/culture-social-support/social-aid/distribution/in-distribution',
                            },
                            {
                                id: 4020504,
                                label: 'Teslim Edilenler',
                                slug: '/culture-social-support/social-aid/distribution/delivered',
                            },
                            {
                                id: 4020505,
                                label: 'Teslim İşlemi Yap',
                                slug: '/culture-social-support/social-aid/distribution/deliver',
                            },
                        ],
                    },
                    {
                        id: 40206,
                        label: 'Raporlar',
                        slug: '/culture-social-support/social-aid/reports',
                        children: [
                            {
                                id: 4020601,
                                label: 'Başvuru Durum Raporu',
                                slug: '/culture-social-support/social-aid/reports/application-status',
                            },
                            {
                                id: 4020602,
                                label: 'Yardım Türü Raporu',
                                slug: '/culture-social-support/social-aid/reports/aid-type',
                            },
                            {
                                id: 4020603,
                                label: 'Aylık Özet Raporu',
                                slug: '/culture-social-support/social-aid/reports/monthly-summary',
                            },
                            {
                                id: 4020604,
                                label: 'Mahalle Bazlı Raporu',
                                slug: '/culture-social-support/social-aid/reports/district-based',
                            },
                            {
                                id: 4020605,
                                label: 'Ortalama Süre Raporu',
                                slug: '/culture-social-support/social-aid/reports/average-duration',
                            },
                            {
                                id: 4020606,
                                label: 'Mali Rapor',
                                slug: '/culture-social-support/social-aid/reports/financial',
                            },
                            {
                                id: 4020607,
                                label: 'Çalışan Performans Raporu',
                                slug: '/culture-social-support/social-aid/reports/employee-performance',
                            },
                            {
                                id: 4020608,
                                label: 'Özel Rapor Oluştur',
                                slug: '/culture-social-support/social-aid/reports/custom',
                            },
                        ],
                    },
                    {
                        id: 40207,
                        label: 'Tanımlar',
                        slug: '/culture-social-support/social-aid/definitions',
                        children: [
                            {
                                id: 4020701,
                                label: 'Yardım Kalemleri',
                                slug: '/culture-social-support/social-aid/definitions/aid-items',
                            },
                            {
                                id: 4020702,
                                label: 'Yardım Kategorileri',
                                slug: '/culture-social-support/social-aid/definitions/aid-categories',
                            },
                            {
                                id: 4020703,
                                label: 'Mahalle Listesi',
                                slug: '/culture-social-support/social-aid/definitions/districts',
                            },
                            {
                                id: 4020704,
                                label: 'Şablon Metinler',
                                slug: '/culture-social-support/social-aid/definitions/templates',
                            },
                        ],
                    },
                    {
                        id: 40208,
                        label: 'Ayarlar',
                        slug: '/culture-social-support/social-aid/settings',
                        children: [
                            {
                                id: 4020801,
                                label: 'Bildirim Ayarları',
                                slug: '/culture-social-support/social-aid/settings/notifications',
                            },
                            {
                                id: 4020802,
                                label: 'Kullanıcı Tercihleri',
                                slug: '/culture-social-support/social-aid/settings/user-preferences',
                            },
                            {
                                id: 4020803,
                                label: 'Yetki Matrisi',
                                slug: '/culture-social-support/social-aid/settings/authorization-matrix',
                            },
                        ],
                    },
                ],
            },
            {
                id: 403,
                label: 'Kültür Merkezleri İşletme',
                slug: '/culture-social-support/culture-centers',
                order: 3,
                children: [
                    {
                        id: 40301,
                        label: 'Merkez Envanteri',
                        slug: '/culture-social-support/culture-centers/inventory',
                    },
                    {
                        id: 40302,
                        label: 'Yeni Merkez Ekle',
                        slug: '/culture-social-support/culture-centers/new-center',
                    },
                    {
                        id: 40303,
                        label: 'Salon/Mekan Tanımları',
                        slug: '/culture-social-support/culture-centers/hall-definitions',
                    },
                    {
                        id: 40304,
                        label: 'Kapasite Bilgileri',
                        slug: '/culture-social-support/culture-centers/capacity-info',
                    },
                    {
                        id: 40305,
                        label: 'Ekipman Listesi',
                        slug: '/culture-social-support/culture-centers/equipment-list',
                    },
                    {
                        id: 40306,
                        label: 'Rezervasyon Yönetimi',
                        slug: '/culture-social-support/culture-centers/reservation-management',
                    },
                    {
                        id: 40307,
                        label: 'Rezervasyon Takvimi',
                        slug: '/culture-social-support/culture-centers/reservation-calendar',
                    },
                    {
                        id: 40308,
                        label: 'Bekleyen Rezervasyonlar',
                        slug: '/culture-social-support/culture-centers/pending-reservations',
                    },
                    {
                        id: 40309,
                        label: 'Onaylanan Rezervasyonlar',
                        slug: '/culture-social-support/culture-centers/approved-reservations',
                    },
                    {
                        id: 40310,
                        label: 'İptal Edilen Rezervasyonlar',
                        slug: '/culture-social-support/culture-centers/cancelled-reservations',
                    },
                    {
                        id: 40311,
                        label: 'Salon Kullanım Ücretleri',
                        slug: '/culture-social-support/culture-centers/hall-fees',
                    },
                    {
                        id: 40312,
                        label: 'Ödeme Takibi',
                        slug: '/culture-social-support/culture-centers/payment-tracking',
                    },
                    {
                        id: 40313,
                        label: 'Personel Görevlendirme',
                        slug: '/culture-social-support/culture-centers/staff-assignment',
                    },
                    {
                        id: 40314,
                        label: 'Bakım ve Onarım',
                        slug: '/culture-social-support/culture-centers/maintenance',
                    },
                    {
                        id: 40315,
                        label: 'Kullanım İstatistikleri',
                        slug: '/culture-social-support/culture-centers/usage-statistics',
                    },
                ],
            },
            {
                id: 404,
                label: 'Kültürel Etkinlikler',
                slug: '/culture-social-support/events',
                order: 4,
                children: [
                    {
                        id: 40401,
                        label: 'Etkinlik Takvimi',
                        slug: '/culture-social-support/events/calendar',
                    },
                    {
                        id: 40402,
                        label: 'Yeni Etkinlik Oluştur',
                        slug: '/culture-social-support/events/new-event',
                    },
                    {
                        id: 40403,
                        label: 'Planlanan Etkinlikler',
                        slug: '/culture-social-support/events/planned',
                    },
                    {
                        id: 40404,
                        label: 'Devam Eden Etkinlikler',
                        slug: '/culture-social-support/events/ongoing',
                    },
                    {
                        id: 40405,
                        label: 'Tamamlanan Etkinlikler',
                        slug: '/culture-social-support/events/completed',
                    },
                    {
                        id: 40406,
                        label: 'İptal Edilen Etkinlikler',
                        slug: '/culture-social-support/events/cancelled',
                    },
                    {
                        id: 40407,
                        label: 'Etkinlik Kategorileri',
                        slug: '/culture-social-support/events/categories',
                        children: [
                            {
                                id: 4040701,
                                label: 'Konserler',
                                slug: '/culture-social-support/events/categories/concerts',
                            },
                            {
                                id: 4040702,
                                label: 'Tiyatro Gösterileri',
                                slug: '/culture-social-support/events/categories/theater',
                            },
                            {
                                id: 4040703,
                                label: 'Sergiler',
                                slug: '/culture-social-support/events/categories/exhibitions',
                            },
                            {
                                id: 4040704,
                                label: 'Konferanslar/Seminerler',
                                slug: '/culture-social-support/events/categories/conferences',
                            },
                            {
                                id: 4040705,
                                label: 'Festivaller',
                                slug: '/culture-social-support/events/categories/festivals',
                            },
                            {
                                id: 4040706,
                                label: 'Workshoplar',
                                slug: '/culture-social-support/events/categories/workshops',
                            },
                            {
                                id: 4040707,
                                label: 'Söyleşiler',
                                slug: '/culture-social-support/events/categories/talks',
                            },
                        ],
                    },
                    {
                        id: 40408,
                        label: 'Katılımcı Yönetimi',
                        slug: '/culture-social-support/events/participant',
                        children: [
                            {
                                id: 4040801,
                                label: 'Katılım Kayıtları',
                                slug: '/culture-social-support/events/participant/registrations',
                            },
                            {
                                id: 4040802,
                                label: 'Davetiye Gönderimi',
                                slug: '/culture-social-support/events/participant/invitations',
                            },
                            {
                                id: 4040803,
                                label: 'Katılım İstatistikleri',
                                slug: '/culture-social-support/events/participant/statistics',
                            },
                        ],
                    },
                    {
                        id: 40409,
                        label: 'Sanatçı/Konuşmacı Yönetimi',
                        slug: '/culture-social-support/events/artist',
                        children: [
                            {
                                id: 4040901,
                                label: 'Sanatçı Listesi',
                                slug: '/culture-social-support/events/artist/list',
                            },
                            {
                                id: 4040902,
                                label: 'Sözleşme Yönetimi',
                                slug: '/culture-social-support/events/artist/contract-management',
                            },
                            {
                                id: 4040903,
                                label: 'Ödeme Takibi',
                                slug: '/culture-social-support/events/artist/payment-tracking',
                            },
                        ],
                    },
                    {
                        id: 40410,
                        label: 'Bütçe Yönetimi',
                        slug: '/culture-social-support/events/budget',
                        children: [
                            {
                                id: 4041001,
                                label: 'Gelir/Gider Takibi',
                                slug: '/culture-social-support/events/budget/income-expense-tracking',
                            },
                            {
                                id: 4041002,
                                label: 'Sponsor Yönetimi',
                                slug: '/culture-social-support/events/budget/sponsor-management',
                            },
                        ],
                    },
                    {
                        id: 40411,
                        label: 'Tanıtım/Duyuru',
                        slug: '/culture-social-support/events/promotion',
                    },
                ],
            },
            {
                id: 405,
                label: 'Mesleki/Sanatsal/Sportif Kurslar',
                slug: '/culture-social-support/courses',
                order: 5,
                children: [
                    {
                        id: 40501,
                        label: 'Kurs Yönetimi',
                        slug: '/culture-social-support/courses/management',
                        children: [
                            {
                                id: 4050101,
                                label: 'Kurs Listesi',
                                slug: '/culture-social-support/courses/management/list',
                            },
                            {
                                id: 4050102,
                                label: 'Yeni Kurs Aç',
                                slug: '/culture-social-support/courses/management/new-course',
                            },
                            {
                                id: 4050103,
                                label: 'Aktif Kurslar',
                                slug: '/culture-social-support/courses/management/active',
                            },
                            {
                                id: 4050104,
                                label: 'Tamamlanan Kurslar',
                                slug: '/culture-social-support/courses/management/completed',
                            },
                            {
                                id: 4050105,
                                label: 'İptal Edilen Kurslar',
                                slug: '/culture-social-support/courses/management/cancelled',
                            },
                        ],
                    },
                    {
                        id: 40502,
                        label: 'Kurs Kategorileri',
                        slug: '/culture-social-support/courses/categories',
                        children: [
                            {
                                id: 4050201,
                                label: 'Mesleki Kurslar',
                                slug: '/culture-social-support/courses/categories/vocational',
                                children: [
                                    {
                                        id: 405020101,
                                        label: 'Bilgisayar',
                                        slug: '/culture-social-support/courses/categories/vocational/computer',
                                    },
                                    {
                                        id: 405020102,
                                        label: 'Muhasebe',
                                        slug: '/culture-social-support/courses/categories/vocational/accounting',
                                    },
                                    {
                                        id: 405020103,
                                        label: 'Dil Kursları',
                                        slug: '/culture-social-support/courses/categories/vocational/language',
                                    },
                                    {
                                        id: 405020104,
                                        label: 'Mesleki Beceriler',
                                        slug: '/culture-social-support/courses/categories/vocational/skills',
                                    },
                                    {
                                        id: 405020105,
                                        label: 'İş Geliştirme',
                                        slug: '/culture-social-support/courses/categories/vocational/business-development',
                                    },
                                ],
                            },
                            {
                                id: 4050202,
                                label: 'Sanatsal Kurslar',
                                slug: '/culture-social-support/courses/categories/artistic',
                                children: [
                                    {
                                        id: 405020201,
                                        label: 'Resim',
                                        slug: '/culture-social-support/courses/categories/artistic/painting',
                                    },
                                    {
                                        id: 405020202,
                                        label: 'Müzik',
                                        slug: '/culture-social-support/courses/categories/artistic/music',
                                    },
                                    {
                                        id: 405020203,
                                        label: 'Dans',
                                        slug: '/culture-social-support/courses/categories/artistic/dance',
                                    },
                                    {
                                        id: 405020204,
                                        label: 'Tiyatro',
                                        slug: '/culture-social-support/courses/categories/artistic/theater',
                                    },
                                    {
                                        id: 405020205,
                                        label: 'El Sanatları',
                                        slug: '/culture-social-support/courses/categories/artistic/handicrafts',
                                    },
                                    {
                                        id: 405020206,
                                        label: 'Fotoğrafçılık',
                                        slug: '/culture-social-support/courses/categories/artistic/photography',
                                    },
                                ],
                            },
                            {
                                id: 4050203,
                                label: 'Sportif Kurslar',
                                slug: '/culture-social-support/courses/categories/sports',
                                children: [
                                    {
                                        id: 405020301,
                                        label: 'Yüzme',
                                        slug: '/culture-social-support/courses/categories/sports/swimming',
                                    },
                                    {
                                        id: 405020302,
                                        label: 'Basketbol',
                                        slug: '/culture-social-support/courses/categories/sports/basketball',
                                    },
                                    {
                                        id: 405020303,
                                        label: 'Voleybol',
                                        slug: '/culture-social-support/courses/categories/sports/volleyball',
                                    },
                                    {
                                        id: 405020304,
                                        label: 'Tenis',
                                        slug: '/culture-social-support/courses/categories/sports/tennis',
                                    },
                                    {
                                        id: 405020305,
                                        label: 'Yoga/Pilates',
                                        slug: '/culture-social-support/courses/categories/sports/yoga-pilates',
                                    },
                                    {
                                        id: 405020306,
                                        label: 'Fitness',
                                        slug: '/culture-social-support/courses/categories/sports/fitness',
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        id: 40503,
                        label: 'Eğitmen Yönetimi',
                        slug: '/culture-social-support/courses/instructor',
                        children: [
                            {
                                id: 4050301,
                                label: 'Eğitmen Listesi',
                                slug: '/culture-social-support/courses/instructor/list',
                            },
                            {
                                id: 4050302,
                                label: 'Eğitmen Ataması',
                                slug: '/culture-social-support/courses/instructor/assignment',
                            },
                            {
                                id: 4050303,
                                label: 'Performans Takibi',
                                slug: '/culture-social-support/courses/instructor/performance-tracking',
                            },
                            {
                                id: 4050304,
                                label: 'Ödeme Yönetimi',
                                slug: '/culture-social-support/courses/instructor/payment-management',
                            },
                        ],
                    },
                    {
                        id: 40504,
                        label: 'Öğrenci Yönetimi',
                        slug: '/culture-social-support/courses/student',
                        children: [
                            {
                                id: 4050401,
                                label: 'Kayıt İşlemleri',
                                slug: '/culture-social-support/courses/student/registration',
                            },
                            {
                                id: 4050402,
                                label: 'Öğrenci Listesi',
                                slug: '/culture-social-support/courses/student/list',
                            },
                            {
                                id: 4050403,
                                label: 'Devam Takibi',
                                slug: '/culture-social-support/courses/student/attendance-tracking',
                            },
                            {
                                id: 4050404,
                                label: 'Not/Değerlendirme',
                                slug: '/culture-social-support/courses/student/grading',
                            },
                            {
                                id: 4050405,
                                label: 'Sertifika Bastırma',
                                slug: '/culture-social-support/courses/student/certificate-printing',
                            },
                            {
                                id: 4050406,
                                label: 'Ücret Tahsilatı',
                                slug: '/culture-social-support/courses/student/fee-collection',
                            },
                        ],
                    },
                    {
                        id: 40505,
                        label: 'Ders Programları',
                        slug: '/culture-social-support/courses/schedule',
                        children: [
                            {
                                id: 4050501,
                                label: 'Haftalık Program',
                                slug: '/culture-social-support/courses/schedule/weekly',
                            },
                            {
                                id: 4050502,
                                label: 'Salon Ataması',
                                slug: '/culture-social-support/courses/schedule/hall-assignment',
                            },
                        ],
                    },
                    {
                        id: 40506,
                        label: 'Malzeme Yönetimi',
                        slug: '/culture-social-support/courses/material-management',
                    },
                    {
                        id: 40507,
                        label: 'İstatistikler',
                        slug: '/culture-social-support/courses/statistics',
                    },
                ],
            },
            {
                id: 406,
                label: 'Toplum Merkezi Hizmetleri',
                slug: '/culture-social-support/community-center',
                order: 6,
                children: [
                    {
                        id: 40601,
                        label: 'Merkez Listesi',
                        slug: '/culture-social-support/community-center/list',
                    },
                    {
                        id: 40602,
                        label: 'Faaliyetler',
                        slug: '/culture-social-support/community-center/activities',
                    },
                    {
                        id: 40603,
                        label: 'Kadın Destek Programları',
                        slug: '/culture-social-support/community-center/women-support',
                    },
                    {
                        id: 40604,
                        label: 'Çocuk Kulüpleri',
                        slug: '/culture-social-support/community-center/children-clubs',
                    },
                    {
                        id: 40605,
                        label: 'Yaşlı Hizmetleri',
                        slug: '/culture-social-support/community-center/elderly-services',
                    },
                    {
                        id: 40606,
                        label: 'Engelli Hizmetleri',
                        slug: '/culture-social-support/community-center/disability-services',
                    },
                    {
                        id: 40607,
                        label: 'Psikolojik Danışmanlık',
                        slug: '/culture-social-support/community-center/psychological-counseling',
                    },
                    {
                        id: 40608,
                        label: 'Hukuki Danışmanlık',
                        slug: '/culture-social-support/community-center/legal-counseling',
                    },
                    {
                        id: 40609,
                        label: 'Meslek Edindirme',
                        slug: '/culture-social-support/community-center/vocational-training',
                    },
                    {
                        id: 40610,
                        label: 'Hobi Atölyeleri',
                        slug: '/culture-social-support/community-center/hobby-workshops',
                    },
                    {
                        id: 40611,
                        label: 'Sosyal Etkinlikler',
                        slug: '/culture-social-support/community-center/social-events',
                    },
                ],
            },
            {
                id: 407,
                label: 'Raporlar',
                slug: '/culture-social-support/reports',
                order: 7,
                children: [
                    {
                        id: 40701,
                        label: 'Sosyal Yardım Raporları',
                        slug: '/culture-social-support/reports/social-aid',
                    },
                    {
                        id: 40702,
                        label: 'Kültür Merkezi Raporları',
                        slug: '/culture-social-support/reports/culture-center',
                    },
                    {
                        id: 40703,
                        label: 'Etkinlik Raporları',
                        slug: '/culture-social-support/reports/events',
                    },
                    {
                        id: 40704,
                        label: 'Kurs Raporları',
                        slug: '/culture-social-support/reports/courses',
                    },
                    {
                        id: 40705,
                        label: 'Katılımcı İstatistikleri',
                        slug: '/culture-social-support/reports/participant-statistics',
                    },
                    {
                        id: 40706,
                        label: 'Mali Raporlar',
                        slug: '/culture-social-support/reports/financial',
                    },
                    {
                        id: 40707,
                        label: 'Bütçe Analizi',
                        slug: '/culture-social-support/reports/budget-analysis',
                    },
                    {
                        id: 40708,
                        label: 'Gelir/Gider Özeti',
                        slug: '/culture-social-support/reports/income-expense-summary',
                    },
                    {
                        id: 40709,
                        label: 'Bölge Bazlı Analiz',
                        slug: '/culture-social-support/reports/regional-analysis',
                    },
                    {
                        id: 40710,
                        label: 'Özel Rapor Oluştur',
                        slug: '/culture-social-support/reports/custom',
                    },
                ],
            },
            {
                id: 408,
                label: 'Tanımlar',
                slug: '/culture-social-support/definitions',
                order: 8,
                children: [
                    {
                        id: 40801,
                        label: 'Etkinlik Türleri',
                        slug: '/culture-social-support/definitions/event-types',
                    },
                    {
                        id: 40802,
                        label: 'Kurs Kategorileri',
                        slug: '/culture-social-support/definitions/course-categories',
                    },
                    {
                        id: 40803,
                        label: 'Salon/Mekan Tanımları',
                        slug: '/culture-social-support/definitions/hall-venue',
                    },
                    {
                        id: 40804,
                        label: 'Ücret Tarifeleri',
                        slug: '/culture-social-support/definitions/fee-tariffs',
                    },
                    {
                        id: 40805,
                        label: 'Sertifika Şablonları',
                        slug: '/culture-social-support/definitions/certificate-templates',
                    },
                    {
                        id: 40806,
                        label: 'Duyuru Şablonları',
                        slug: '/culture-social-support/definitions/announcement-templates',
                    },
                ],
            },
            {
                id: 409,
                label: 'Ayarlar',
                slug: '/culture-social-support/settings',
                order: 9,
                children: [
                    {
                        id: 40901,
                        label: 'Rezervasyon Kuralları',
                        slug: '/culture-social-support/settings/reservation-rules',
                    },
                    {
                        id: 40902,
                        label: 'Kayıt Kuralları',
                        slug: '/culture-social-support/settings/registration-rules',
                    },
                    {
                        id: 40903,
                        label: 'Bildirim Ayarları',
                        slug: '/culture-social-support/settings/notifications',
                    },
                    {
                        id: 40904,
                        label: 'Ödeme Ayarları',
                        slug: '/culture-social-support/settings/payment-settings',
                    },
                    {
                        id: 40905,
                        label: 'Yetki Matrisi',
                        slug: '/culture-social-support/settings/authorization-matrix',
                    },
                    {
                        id: 40906,
                        label: 'Entegrasyon Ayarları',
                        slug: '/culture-social-support/settings/integrations',
                    },
                ],
            },
        ],
    },
    {
        id: 5,
        label: 'Kaynak ve Envanter Yönetimi',
        slug: '/resource-inventory-management',
        order: 5,
        isModule: false,
        children: [
            {
                id: 501,
                label: 'Kontrol Paneli',
                slug: '/resource-inventory-management/dashboard',
                order: 1,
            },
            {
                id: 502,
                label: 'Taşınmaz Mal Takibi',
                slug: '/resource-inventory-management/immovable-property',
                order: 2,
                children: [
                    {
                        id: 50201,
                        label: 'Taşınmaz Envanteri',
                        slug: '/resource-inventory-management/immovable-property/inventory',
                    },
                    {
                        id: 50202,
                        label: 'Yeni Taşınmaz Ekle',
                        slug: '/resource-inventory-management/immovable-property/new',
                    },
                    {
                        id: 50203,
                        label: 'Arsa/Arazi',
                        slug: '/resource-inventory-management/immovable-property/land',
                    },
                    {
                        id: 50204,
                        label: 'Binalar',
                        slug: '/resource-inventory-management/immovable-property/buildings',
                    },
                    {
                        id: 50205,
                        label: 'İşyerleri',
                        slug: '/resource-inventory-management/immovable-property/workplaces',
                    },
                    {
                        id: 50206,
                        label: 'Kamu Tesisleri',
                        slug: '/resource-inventory-management/immovable-property/public-facilities',
                    },
                    {
                        id: 50207,
                        label: 'Taşınmaz Bilgileri',
                        slug: '/resource-inventory-management/immovable-property/info',
                        children: [
                            {
                                id: 5020701,
                                label: 'Ada/Parsel Bilgisi',
                                slug: '/resource-inventory-management/immovable-property/info/island-parcel',
                            },
                            {
                                id: 5020702,
                                label: 'Tapu Kaydı',
                                slug: '/resource-inventory-management/immovable-property/info/title-deed',
                            },
                            {
                                id: 5020703,
                                label: 'İmar Durumu',
                                slug: '/resource-inventory-management/immovable-property/info/zoning-status',
                            },
                            {
                                id: 5020704,
                                label: 'Metrekare Bilgisi',
                                slug: '/resource-inventory-management/immovable-property/info/square-meter',
                            },
                            {
                                id: 5020705,
                                label: 'Değerleme',
                                slug: '/resource-inventory-management/immovable-property/info/valuation',
                            },
                            {
                                id: 5020706,
                                label: 'Lokasyon (Harita)',
                                slug: '/resource-inventory-management/immovable-property/info/location-map',
                            },
                            {
                                id: 5020707,
                                label: 'Fotoğraflar',
                                slug: '/resource-inventory-management/immovable-property/info/photos',
                            },
                        ],
                    },
                    {
                        id: 50208,
                        label: 'Kiralama İşlemleri',
                        slug: '/resource-inventory-management/immovable-property/rental',
                        children: [
                            {
                                id: 5020801,
                                label: 'Kiralanan Taşınmazlar',
                                slug: '/resource-inventory-management/immovable-property/rental/rented',
                            },
                            {
                                id: 5020802,
                                label: 'Kira Sözleşmeleri',
                                slug: '/resource-inventory-management/immovable-property/rental/contracts',
                            },
                            {
                                id: 5020803,
                                label: 'Kira Tahsilatı',
                                slug: '/resource-inventory-management/immovable-property/rental/collection',
                            },
                            {
                                id: 5020804,
                                label: 'Sözleşme Yenileme',
                                slug: '/resource-inventory-management/immovable-property/rental/contract-renewal',
                            },
                            {
                                id: 5020805,
                                label: 'Kira Artış İşlemleri',
                                slug: '/resource-inventory-management/immovable-property/rental/rent-increase',
                            },
                        ],
                    },
                    {
                        id: 50209,
                        label: 'Satış İşlemleri',
                        slug: '/resource-inventory-management/immovable-property/sales',
                        children: [
                            {
                                id: 5020901,
                                label: 'Satışa Çıkarılan',
                                slug: '/resource-inventory-management/immovable-property/sales/for-sale',
                            },
                            {
                                id: 5020902,
                                label: 'Satış Süreci',
                                slug: '/resource-inventory-management/immovable-property/sales/process',
                            },
                            {
                                id: 5020903,
                                label: 'Satış Onayı',
                                slug: '/resource-inventory-management/immovable-property/sales/approval',
                            },
                            {
                                id: 5020904,
                                label: 'Satış Tamamlama',
                                slug: '/resource-inventory-management/immovable-property/sales/completion',
                            },
                        ],
                    },
                    {
                        id: 50210,
                        label: 'Bakım ve Onarım',
                        slug: '/resource-inventory-management/immovable-property/maintenance',
                    },
                    {
                        id: 50211,
                        label: 'Sigorta Takibi',
                        slug: '/resource-inventory-management/immovable-property/insurance-tracking',
                    },
                    {
                        id: 50212,
                        label: 'Vergi/Harç İşlemleri',
                        slug: '/resource-inventory-management/immovable-property/tax-fee',
                    },
                    {
                        id: 50213,
                        label: 'Taşınmaz Raporları',
                        slug: '/resource-inventory-management/immovable-property/reports',
                    },
                ],
            },
            {
                id: 503,
                label: 'Mülk Edinme İşlemleri',
                slug: '/resource-inventory-management/property-acquisition',
                order: 3,
                children: [
                    {
                        id: 50301,
                        label: 'Satın Alma İşlemleri',
                        slug: '/resource-inventory-management/property-acquisition/purchase',
                        children: [
                            {
                                id: 5030101,
                                label: 'Satın Alma Talepleri',
                                slug: '/resource-inventory-management/property-acquisition/purchase/requests',
                            },
                            {
                                id: 5030102,
                                label: 'Yeni Talep Oluştur',
                                slug: '/resource-inventory-management/property-acquisition/purchase/new-request',
                            },
                            {
                                id: 5030103,
                                label: 'İnceleme Aşamasında',
                                slug: '/resource-inventory-management/property-acquisition/purchase/under-review',
                            },
                            {
                                id: 5030104,
                                label: 'Onay Bekleyenler',
                                slug: '/resource-inventory-management/property-acquisition/purchase/pending-approval',
                            },
                            {
                                id: 5030105,
                                label: 'Onaylanan Talepler',
                                slug: '/resource-inventory-management/property-acquisition/purchase/approved',
                            },
                            {
                                id: 5030106,
                                label: 'Değerleme Raporu',
                                slug: '/resource-inventory-management/property-acquisition/purchase/valuation-report',
                            },
                            {
                                id: 5030107,
                                label: 'Tapu İşlemleri',
                                slug: '/resource-inventory-management/property-acquisition/purchase/title-deed',
                            },
                            {
                                id: 5030108,
                                label: 'Ödeme İşlemleri',
                                slug: '/resource-inventory-management/property-acquisition/purchase/payment',
                            },
                        ],
                    },
                    {
                        id: 50302,
                        label: 'Kamulaştırma İşlemleri',
                        slug: '/resource-inventory-management/property-acquisition/expropriation',
                        children: [
                            {
                                id: 5030201,
                                label: 'Kamulaştırma Talepleri',
                                slug: '/resource-inventory-management/property-acquisition/expropriation/requests',
                            },
                            {
                                id: 5030202,
                                label: 'Yeni Talep Oluştur',
                                slug: '/resource-inventory-management/property-acquisition/expropriation/new-request',
                            },
                            {
                                id: 5030203,
                                label: 'İmar Planı Entegrasyonu',
                                slug: '/resource-inventory-management/property-acquisition/expropriation/zoning-integration',
                            },
                            {
                                id: 5030204,
                                label: 'Değer Tespiti',
                                slug: '/resource-inventory-management/property-acquisition/expropriation/value-determination',
                            },
                            {
                                id: 5030205,
                                label: 'İtiraz Süreci',
                                slug: '/resource-inventory-management/property-acquisition/expropriation/objection-process',
                            },
                            {
                                id: 5030206,
                                label: 'Mahkeme Süreci',
                                slug: '/resource-inventory-management/property-acquisition/expropriation/court-process',
                            },
                            {
                                id: 5030207,
                                label: 'Tescil İşlemleri',
                                slug: '/resource-inventory-management/property-acquisition/expropriation/registration',
                            },
                            {
                                id: 5030208,
                                label: 'Ödeme/Bedel İşlemleri',
                                slug: '/resource-inventory-management/property-acquisition/expropriation/payment',
                            },
                        ],
                    },
                    {
                        id: 50303,
                        label: 'Bağış/Devir İşlemleri',
                        slug: '/resource-inventory-management/property-acquisition/donation-transfer',
                    },
                    {
                        id: 50304,
                        label: 'Trampa İşlemleri',
                        slug: '/resource-inventory-management/property-acquisition/exchange',
                    },
                    {
                        id: 50305,
                        label: 'İşlem Raporları',
                        slug: '/resource-inventory-management/property-acquisition/transaction-reports',
                    },
                ],
            },
            {
                id: 504,
                label: 'Taşınır Mal Takibi',
                slug: '/resource-inventory-management/movable-property',
                order: 4,
                children: [
                    {
                        id: 50401,
                        label: 'Demirbaş Envanteri',
                        slug: '/resource-inventory-management/movable-property/inventory',
                    },
                    {
                        id: 50402,
                        label: 'Yeni Demirbaş Ekle',
                        slug: '/resource-inventory-management/movable-property/new',
                    },
                    {
                        id: 50403,
                        label: 'Demirbaş Kategorileri',
                        slug: '/resource-inventory-management/movable-property/categories',
                        children: [
                            {
                                id: 5040301,
                                label: 'Mobilya',
                                slug: '/resource-inventory-management/movable-property/categories/furniture',
                            },
                            {
                                id: 5040302,
                                label: 'Elektronik',
                                slug: '/resource-inventory-management/movable-property/categories/electronics',
                            },
                            {
                                id: 5040303,
                                label: 'Bilgisayar/Yazıcı',
                                slug: '/resource-inventory-management/movable-property/categories/computer-printer',
                            },
                            {
                                id: 5040304,
                                label: 'Araç/Gereç',
                                slug: '/resource-inventory-management/movable-property/categories/tools-equipment',
                            },
                            {
                                id: 5040305,
                                label: 'Makine/Teçhizat',
                                slug: '/resource-inventory-management/movable-property/categories/machinery',
                            },
                            {
                                id: 5040306,
                                label: 'Diğer',
                                slug: '/resource-inventory-management/movable-property/categories/other',
                            },
                        ],
                    },
                    {
                        id: 50404,
                        label: 'Demirbaş Bilgileri',
                        slug: '/resource-inventory-management/movable-property/info',
                        children: [
                            {
                                id: 5040401,
                                label: 'Zimmet Bilgisi',
                                slug: '/resource-inventory-management/movable-property/info/custody',
                            },
                            {
                                id: 5040402,
                                label: 'Lokasyon',
                                slug: '/resource-inventory-management/movable-property/info/location',
                            },
                            {
                                id: 5040403,
                                label: 'Durum (Aktif/Arızalı/Hurda)',
                                slug: '/resource-inventory-management/movable-property/info/status',
                            },
                            {
                                id: 5040404,
                                label: 'Değer',
                                slug: '/resource-inventory-management/movable-property/info/value',
                            },
                            {
                                id: 5040405,
                                label: 'Amortisman',
                                slug: '/resource-inventory-management/movable-property/info/depreciation',
                            },
                            {
                                id: 5040406,
                                label: 'Fotoğraf/Barkod',
                                slug: '/resource-inventory-management/movable-property/info/photo-barcode',
                            },
                        ],
                    },
                    {
                        id: 50405,
                        label: 'Zimmet İşlemleri',
                        slug: '/resource-inventory-management/movable-property/custody-operations',
                        children: [
                            {
                                id: 5040501,
                                label: 'Zimmet Verme',
                                slug: '/resource-inventory-management/movable-property/custody-operations/assign',
                            },
                            {
                                id: 5040502,
                                label: 'Zimmet Devir',
                                slug: '/resource-inventory-management/movable-property/custody-operations/transfer',
                            },
                            {
                                id: 5040503,
                                label: 'Zimmet İade',
                                slug: '/resource-inventory-management/movable-property/custody-operations/return',
                            },
                            {
                                id: 5040504,
                                label: 'Zimmet Raporu',
                                slug: '/resource-inventory-management/movable-property/custody-operations/report',
                            },
                        ],
                    },
                    {
                        id: 50406,
                        label: 'Transfer İşlemleri',
                        slug: '/resource-inventory-management/movable-property/transfer',
                        children: [
                            {
                                id: 5040601,
                                label: 'Birim İçi Transfer',
                                slug: '/resource-inventory-management/movable-property/transfer/internal',
                            },
                            {
                                id: 5040602,
                                label: 'Birimler Arası Transfer',
                                slug: '/resource-inventory-management/movable-property/transfer/inter-department',
                            },
                            {
                                id: 5040603,
                                label: 'Transfer Takibi',
                                slug: '/resource-inventory-management/movable-property/transfer/tracking',
                            },
                        ],
                    },
                    {
                        id: 50407,
                        label: 'Bakım ve Onarım',
                        slug: '/resource-inventory-management/movable-property/maintenance',
                        children: [
                            {
                                id: 5040701,
                                label: 'Bakım Talepleri',
                                slug: '/resource-inventory-management/movable-property/maintenance/requests',
                            },
                            {
                                id: 5040702,
                                label: 'Arıza Kayıtları',
                                slug: '/resource-inventory-management/movable-property/maintenance/failure-records',
                            },
                            {
                                id: 5040703,
                                label: 'Onarım İşlemleri',
                                slug: '/resource-inventory-management/movable-property/maintenance/repair-operations',
                            },
                            {
                                id: 5040704,
                                label: 'Bakım Geçmişi',
                                slug: '/resource-inventory-management/movable-property/maintenance/history',
                            },
                        ],
                    },
                    {
                        id: 50408,
                        label: 'Hurda Çıkarma',
                        slug: '/resource-inventory-management/movable-property/scrap',
                        children: [
                            {
                                id: 5040801,
                                label: 'Hurda Talepleri',
                                slug: '/resource-inventory-management/movable-property/scrap/requests',
                            },
                            {
                                id: 5040802,
                                label: 'Hurda Onayı',
                                slug: '/resource-inventory-management/movable-property/scrap/approval',
                            },
                            {
                                id: 5040803,
                                label: 'Hurda Satışı',
                                slug: '/resource-inventory-management/movable-property/scrap/sale',
                            },
                            {
                                id: 5040804,
                                label: 'Kayıttan Düşme',
                                slug: '/resource-inventory-management/movable-property/scrap/write-off',
                            },
                        ],
                    },
                    {
                        id: 50409,
                        label: 'Sayım İşlemleri',
                        slug: '/resource-inventory-management/movable-property/counting',
                        children: [
                            {
                                id: 5040901,
                                label: 'Sayım Planı',
                                slug: '/resource-inventory-management/movable-property/counting/plan',
                            },
                            {
                                id: 5040902,
                                label: 'Sayım Ekipleri',
                                slug: '/resource-inventory-management/movable-property/counting/teams',
                            },
                            {
                                id: 5040903,
                                label: 'Sayım Tutanakları',
                                slug: '/resource-inventory-management/movable-property/counting/minutes',
                            },
                            {
                                id: 5040904,
                                label: 'Eksik/Fazla Tespiti',
                                slug: '/resource-inventory-management/movable-property/counting/missing-surplus',
                            },
                        ],
                    },
                    {
                        id: 50410,
                        label: 'Envanter Raporları',
                        slug: '/resource-inventory-management/movable-property/reports',
                    },
                ],
            },
            {
                id: 505,
                label: 'Hizmet Araçları Yönetimi',
                slug: '/resource-inventory-management/vehicle',
                order: 5,
                children: [
                    {
                        id: 50501,
                        label: 'Araç Envanteri',
                        slug: '/resource-inventory-management/vehicle/inventory',
                    },
                    {
                        id: 50502,
                        label: 'Yeni Araç Ekle',
                        slug: '/resource-inventory-management/vehicle/new',
                    },
                    {
                        id: 50503,
                        label: 'Araç Tipleri',
                        slug: '/resource-inventory-management/vehicle/types',
                        children: [
                            {
                                id: 5050301,
                                label: 'Binek Araç',
                                slug: '/resource-inventory-management/vehicle/types/passenger',
                            },
                            {
                                id: 5050302,
                                label: 'Ticari Araç',
                                slug: '/resource-inventory-management/vehicle/types/commercial',
                            },
                            {
                                id: 5050303,
                                label: 'İş Makinesi',
                                slug: '/resource-inventory-management/vehicle/types/construction-machinery',
                            },
                            {
                                id: 5050304,
                                label: 'Kamyon/Kamyonet',
                                slug: '/resource-inventory-management/vehicle/types/truck',
                            },
                            {
                                id: 5050305,
                                label: 'Çöp Kamyonu',
                                slug: '/resource-inventory-management/vehicle/types/garbage-truck',
                            },
                            {
                                id: 5050306,
                                label: 'Süpürge Aracı',
                                slug: '/resource-inventory-management/vehicle/types/sweeper',
                            },
                            {
                                id: 5050307,
                                label: 'Özel Amaçlı Araçlar',
                                slug: '/resource-inventory-management/vehicle/types/special-purpose',
                            },
                        ],
                    },
                    {
                        id: 50504,
                        label: 'Araç Bilgileri',
                        slug: '/resource-inventory-management/vehicle/info',
                        children: [
                            {
                                id: 5050401,
                                label: 'Plaka/Şasi No',
                                slug: '/resource-inventory-management/vehicle/info/plate-chassis',
                            },
                            {
                                id: 5050402,
                                label: 'Marka/Model/Yıl',
                                slug: '/resource-inventory-management/vehicle/info/brand-model-year',
                            },
                            {
                                id: 5050403,
                                label: 'Ruhsat Bilgileri',
                                slug: '/resource-inventory-management/vehicle/info/license',
                            },
                            {
                                id: 5050404,
                                label: 'Sigorta Bilgileri',
                                slug: '/resource-inventory-management/vehicle/info/insurance',
                            },
                            {
                                id: 5050405,
                                label: 'Muayene Tarihleri',
                                slug: '/resource-inventory-management/vehicle/info/inspection-dates',
                            },
                            {
                                id: 5050406,
                                label: 'Kilometre Bilgisi',
                                slug: '/resource-inventory-management/vehicle/info/mileage',
                            },
                            {
                                id: 5050407,
                                label: 'Fotoğraflar',
                                slug: '/resource-inventory-management/vehicle/info/photos',
                            },
                        ],
                    },
                    {
                        id: 50505,
                        label: 'Araç Atama',
                        slug: '/resource-inventory-management/vehicle/assignment',
                        children: [
                            {
                                id: 5050501,
                                label: 'Sürücü Ataması',
                                slug: '/resource-inventory-management/vehicle/assignment/driver',
                            },
                            {
                                id: 5050502,
                                label: 'Birim Ataması',
                                slug: '/resource-inventory-management/vehicle/assignment/department',
                            },
                            {
                                id: 5050503,
                                label: 'Görev Ataması',
                                slug: '/resource-inventory-management/vehicle/assignment/task',
                            },
                            {
                                id: 5050504,
                                label: 'Atama Geçmişi',
                                slug: '/resource-inventory-management/vehicle/assignment/history',
                            },
                        ],
                    },
                    {
                        id: 50506,
                        label: 'Rota ve Görev Takibi',
                        slug: '/resource-inventory-management/vehicle/route-task',
                        children: [
                            {
                                id: 5050601,
                                label: 'Günlük Görevler',
                                slug: '/resource-inventory-management/vehicle/route-task/daily-tasks',
                            },
                            {
                                id: 5050602,
                                label: 'Rota Planlaması',
                                slug: '/resource-inventory-management/vehicle/route-task/route-planning',
                            },
                            {
                                id: 5050603,
                                label: 'Canlı Takip (GPS)',
                                slug: '/resource-inventory-management/vehicle/route-task/live-tracking',
                            },
                            {
                                id: 5050604,
                                label: 'Görev Raporları',
                                slug: '/resource-inventory-management/vehicle/route-task/task-reports',
                            },
                            {
                                id: 5050605,
                                label: 'Kilometre Takibi',
                                slug: '/resource-inventory-management/vehicle/route-task/mileage-tracking',
                            },
                        ],
                    },
                    {
                        id: 50507,
                        label: 'Yakıt Yönetimi',
                        slug: '/resource-inventory-management/vehicle/fuel',
                        children: [
                            {
                                id: 5050701,
                                label: 'Yakıt İkmali',
                                slug: '/resource-inventory-management/vehicle/fuel/refueling',
                            },
                            {
                                id: 5050702,
                                label: 'Yakıt Kartları',
                                slug: '/resource-inventory-management/vehicle/fuel/cards',
                            },
                            {
                                id: 5050703,
                                label: 'Tüketim Takibi',
                                slug: '/resource-inventory-management/vehicle/fuel/consumption-tracking',
                            },
                            {
                                id: 5050704,
                                label: 'Yakıt Analizi',
                                slug: '/resource-inventory-management/vehicle/fuel/analysis',
                            },
                            {
                                id: 5050705,
                                label: 'Maliyet Hesaplama',
                                slug: '/resource-inventory-management/vehicle/fuel/cost-calculation',
                            },
                        ],
                    },
                    {
                        id: 50508,
                        label: 'Bakım ve Onarım',
                        slug: '/resource-inventory-management/vehicle/maintenance',
                        children: [
                            {
                                id: 5050801,
                                label: 'Periyodik Bakım Takvimi',
                                slug: '/resource-inventory-management/vehicle/maintenance/periodic-calendar',
                            },
                            {
                                id: 5050802,
                                label: 'Bakım Talepleri',
                                slug: '/resource-inventory-management/vehicle/maintenance/requests',
                            },
                            {
                                id: 5050803,
                                label: 'Arıza Kayıtları',
                                slug: '/resource-inventory-management/vehicle/maintenance/failure-records',
                            },
                            {
                                id: 5050804,
                                label: 'Servis İşlemleri',
                                slug: '/resource-inventory-management/vehicle/maintenance/service-operations',
                            },
                            {
                                id: 5050805,
                                label: 'Yedek Parça Takibi',
                                slug: '/resource-inventory-management/vehicle/maintenance/spare-parts-tracking',
                            },
                            {
                                id: 5050806,
                                label: 'Lastik Yönetimi',
                                slug: '/resource-inventory-management/vehicle/maintenance/tire-management',
                            },
                            {
                                id: 5050807,
                                label: 'Bakım Maliyetleri',
                                slug: '/resource-inventory-management/vehicle/maintenance/costs',
                            },
                        ],
                    },
                    {
                        id: 50509,
                        label: 'Trafik Cezaları',
                        slug: '/resource-inventory-management/vehicle/traffic-fines',
                        children: [
                            {
                                id: 5050901,
                                label: 'Ceza Kayıtları',
                                slug: '/resource-inventory-management/vehicle/traffic-fines/records',
                            },
                            {
                                id: 5050902,
                                label: 'Ödeme Takibi',
                                slug: '/resource-inventory-management/vehicle/traffic-fines/payment-tracking',
                            },
                            {
                                id: 5050903,
                                label: 'Sürücüye Rücu',
                                slug: '/resource-inventory-management/vehicle/traffic-fines/recourse-driver',
                            },
                        ],
                    },
                    {
                        id: 50510,
                        label: 'Kaza Kayıtları',
                        slug: '/resource-inventory-management/vehicle/accident',
                        children: [
                            {
                                id: 5051001,
                                label: 'Kaza Tutanakları',
                                slug: '/resource-inventory-management/vehicle/accident/minutes',
                            },
                            {
                                id: 5051002,
                                label: 'Hasar Tespiti',
                                slug: '/resource-inventory-management/vehicle/accident/damage-assessment',
                            },
                            {
                                id: 5051003,
                                label: 'Sigorta İşlemleri',
                                slug: '/resource-inventory-management/vehicle/accident/insurance-operations',
                            },
                            {
                                id: 5051004,
                                label: 'Onarım Takibi',
                                slug: '/resource-inventory-management/vehicle/accident/repair-tracking',
                            },
                        ],
                    },
                    {
                        id: 50511,
                        label: 'Araç Raporları',
                        slug: '/resource-inventory-management/vehicle/reports',
                    },
                ],
            },
            {
                id: 506,
                label: 'Hizmet Binaları Bakım',
                slug: '/resource-inventory-management/building',
                order: 6,
                children: [
                    {
                        id: 50601,
                        label: 'Bina Envanteri',
                        slug: '/resource-inventory-management/building/inventory',
                    },
                    {
                        id: 50602,
                        label: 'Yeni Bina Ekle',
                        slug: '/resource-inventory-management/building/new',
                    },
                    {
                        id: 50603,
                        label: 'Bina Tipleri',
                        slug: '/resource-inventory-management/building/types',
                        children: [
                            {
                                id: 5060301,
                                label: 'Belediye Hizmet Binası',
                                slug: '/resource-inventory-management/building/types/municipality-service',
                            },
                            {
                                id: 5060302,
                                label: 'Kültür Merkezi',
                                slug: '/resource-inventory-management/building/types/culture-center',
                            },
                            {
                                id: 5060303,
                                label: 'Spor Tesisi',
                                slug: '/resource-inventory-management/building/types/sports-facility',
                            },
                            {
                                id: 5060304,
                                label: 'Sosyal Tesis',
                                slug: '/resource-inventory-management/building/types/social-facility',
                            },
                            {
                                id: 5060305,
                                label: 'Depo/Garaj',
                                slug: '/resource-inventory-management/building/types/warehouse-garage',
                            },
                            {
                                id: 5060306,
                                label: 'Diğer',
                                slug: '/resource-inventory-management/building/types/other',
                            },
                        ],
                    },
                    {
                        id: 50604,
                        label: 'Bina Bilgileri',
                        slug: '/resource-inventory-management/building/info',
                        children: [
                            {
                                id: 5060401,
                                label: 'Lokasyon',
                                slug: '/resource-inventory-management/building/info/location',
                            },
                            {
                                id: 5060402,
                                label: 'Metrekare',
                                slug: '/resource-inventory-management/building/info/square-meter',
                            },
                            {
                                id: 5060403,
                                label: 'Kat Sayısı',
                                slug: '/resource-inventory-management/building/info/floor-count',
                            },
                            {
                                id: 5060404,
                                label: 'Yapım Yılı',
                                slug: '/resource-inventory-management/building/info/construction-year',
                            },
                            {
                                id: 5060405,
                                label: 'İmar Durumu',
                                slug: '/resource-inventory-management/building/info/zoning-status',
                            },
                            {
                                id: 5060406,
                                label: 'Değer',
                                slug: '/resource-inventory-management/building/info/value',
                            },
                            {
                                id: 5060407,
                                label: 'Fotoğraflar',
                                slug: '/resource-inventory-management/building/info/photos',
                            },
                        ],
                    },
                    {
                        id: 50605,
                        label: 'Bakım Planlaması',
                        slug: '/resource-inventory-management/building/maintenance-planning',
                        children: [
                            {
                                id: 5060501,
                                label: 'Periyodik Bakım Takvimi',
                                slug: '/resource-inventory-management/building/maintenance-planning/periodic-calendar',
                            },
                            {
                                id: 5060502,
                                label: 'Bakım Talepleri',
                                slug: '/resource-inventory-management/building/maintenance-planning/requests',
                            },
                            {
                                id: 5060503,
                                label: 'Acil Bakım',
                                slug: '/resource-inventory-management/building/maintenance-planning/emergency',
                            },
                            {
                                id: 5060504,
                                label: 'Bakım Geçmişi',
                                slug: '/resource-inventory-management/building/maintenance-planning/history',
                            },
                        ],
                    },
                    {
                        id: 50606,
                        label: 'Bakım Kategorileri',
                        slug: '/resource-inventory-management/building/maintenance-categories',
                        children: [
                            {
                                id: 5060601,
                                label: 'Elektrik Bakımı',
                                slug: '/resource-inventory-management/building/maintenance-categories/electrical',
                            },
                            {
                                id: 5060602,
                                label: 'Su/Tesisat Bakımı',
                                slug: '/resource-inventory-management/building/maintenance-categories/plumbing',
                            },
                            {
                                id: 5060603,
                                label: 'İklimlendirme (Klima/Kalorifer)',
                                slug: '/resource-inventory-management/building/maintenance-categories/hvac',
                            },
                            {
                                id: 5060604,
                                label: 'Asansör Bakımı',
                                slug: '/resource-inventory-management/building/maintenance-categories/elevator',
                            },
                            {
                                id: 5060605,
                                label: 'Yangın Sistemi Bakımı',
                                slug: '/resource-inventory-management/building/maintenance-categories/fire-system',
                            },
                            {
                                id: 5060606,
                                label: 'Dış Cephe Bakımı',
                                slug: '/resource-inventory-management/building/maintenance-categories/facade',
                            },
                            {
                                id: 5060607,
                                label: 'Çatı Bakımı',
                                slug: '/resource-inventory-management/building/maintenance-categories/roof',
                            },
                            {
                                id: 5060608,
                                label: 'Bahçe/Peyzaj Bakımı',
                                slug: '/resource-inventory-management/building/maintenance-categories/garden-landscape',
                            },
                            {
                                id: 5060609,
                                label: 'Temizlik Hizmetleri',
                                slug: '/resource-inventory-management/building/maintenance-categories/cleaning',
                            },
                        ],
                    },
                    {
                        id: 50607,
                        label: 'Hasar ve Onarım',
                        slug: '/resource-inventory-management/building/damage-repair',
                        children: [
                            {
                                id: 5060701,
                                label: 'Hasar Kayıtları',
                                slug: '/resource-inventory-management/building/damage-repair/damage-records',
                            },
                            {
                                id: 5060702,
                                label: 'Onarım Talepleri',
                                slug: '/resource-inventory-management/building/damage-repair/repair-requests',
                            },
                            {
                                id: 5060703,
                                label: 'Tadilat İşleri',
                                slug: '/resource-inventory-management/building/damage-repair/renovation-works',
                            },
                            {
                                id: 5060704,
                                label: 'Onarım Takibi',
                                slug: '/resource-inventory-management/building/damage-repair/repair-tracking',
                            },
                        ],
                    },
                    {
                        id: 50608,
                        label: 'Gider Takibi',
                        slug: '/resource-inventory-management/building/expense-tracking',
                        children: [
                            {
                                id: 5060801,
                                label: 'Elektrik Faturası',
                                slug: '/resource-inventory-management/building/expense-tracking/electricity-bill',
                            },
                            {
                                id: 5060802,
                                label: 'Su Faturası',
                                slug: '/resource-inventory-management/building/expense-tracking/water-bill',
                            },
                            {
                                id: 5060803,
                                label: 'Doğalgaz Faturası',
                                slug: '/resource-inventory-management/building/expense-tracking/natural-gas-bill',
                            },
                            {
                                id: 5060804,
                                label: 'İnternet/Telefon',
                                slug: '/resource-inventory-management/building/expense-tracking/internet-phone',
                            },
                            {
                                id: 5060805,
                                label: 'Temizlik Malzemesi',
                                slug: '/resource-inventory-management/building/expense-tracking/cleaning-supplies',
                            },
                            {
                                id: 5060806,
                                label: 'Diğer Giderler',
                                slug: '/resource-inventory-management/building/expense-tracking/other-expenses',
                            },
                        ],
                    },
                    {
                        id: 50609,
                        label: 'Bina Raporları',
                        slug: '/resource-inventory-management/building/reports',
                    },
                ],
            },
            {
                id: 507,
                label: 'Satın Alma ve Tedarik',
                slug: '/resource-inventory-management/procurement',
                order: 7,
                children: [
                    {
                        id: 50701,
                        label: 'Satın Alma Talepleri',
                        slug: '/resource-inventory-management/procurement/purchase-requests',
                    },
                    {
                        id: 50702,
                        label: 'Yeni Talep Oluştur',
                        slug: '/resource-inventory-management/procurement/new-request',
                    },
                    {
                        id: 50703,
                        label: 'Bekleyen Talepler',
                        slug: '/resource-inventory-management/procurement/pending-requests',
                    },
                    {
                        id: 50704,
                        label: 'Onay Sürecinde',
                        slug: '/resource-inventory-management/procurement/approval-process',
                    },
                    {
                        id: 50705,
                        label: 'Onaylanan Talepler',
                        slug: '/resource-inventory-management/procurement/approved-requests',
                    },
                    {
                        id: 50706,
                        label: 'Red Edilen Talepler',
                        slug: '/resource-inventory-management/procurement/rejected-requests',
                    },
                    {
                        id: 50707,
                        label: 'İhale Süreçleri',
                        slug: '/resource-inventory-management/procurement/tender-processes',
                    },
                    {
                        id: 50708,
                        label: 'Teklif Alma',
                        slug: '/resource-inventory-management/procurement/quotation',
                    },
                    {
                        id: 50709,
                        label: 'Sipariş Yönetimi',
                        slug: '/resource-inventory-management/procurement/order-management',
                    },
                    {
                        id: 50710,
                        label: 'Teslimat Takibi',
                        slug: '/resource-inventory-management/procurement/delivery-tracking',
                    },
                    {
                        id: 50711,
                        label: 'Fatura İşlemleri',
                        slug: '/resource-inventory-management/procurement/invoice-operations',
                    },
                ],
            },
            {
                id: 508,
                label: 'Raporlar',
                slug: '/resource-inventory-management/reports',
                order: 8,
                children: [
                    {
                        id: 50801,
                        label: 'Taşınmaz Envanter Raporu',
                        slug: '/resource-inventory-management/reports/immovable-inventory',
                    },
                    {
                        id: 50802,
                        label: 'Taşınır Envanter Raporu',
                        slug: '/resource-inventory-management/reports/movable-inventory',
                    },
                    {
                        id: 50803,
                        label: 'Araç Filosu Raporu',
                        slug: '/resource-inventory-management/reports/vehicle-fleet',
                    },
                    {
                        id: 50804,
                        label: 'Yakıt Tüketim Raporu',
                        slug: '/resource-inventory-management/reports/fuel-consumption',
                    },
                    {
                        id: 50805,
                        label: 'Bakım Maliyet Raporu',
                        slug: '/resource-inventory-management/reports/maintenance-cost',
                    },
                    {
                        id: 50806,
                        label: 'Zimmet Raporu',
                        slug: '/resource-inventory-management/reports/custody',
                    },
                    {
                        id: 50807,
                        label: 'Bina Gider Raporu',
                        slug: '/resource-inventory-management/reports/building-expenses',
                    },
                    {
                        id: 50808,
                        label: 'Satın Alma Raporu',
                        slug: '/resource-inventory-management/reports/procurement',
                    },
                    {
                        id: 50809,
                        label: 'Amortisman Raporu',
                        slug: '/resource-inventory-management/reports/depreciation',
                    },
                    {
                        id: 50810,
                        label: 'Değer Takip Raporu',
                        slug: '/resource-inventory-management/reports/value-tracking',
                    },
                    {
                        id: 50811,
                        label: 'Özel Rapor Oluştur',
                        slug: '/resource-inventory-management/reports/custom',
                    },
                ],
            },
            {
                id: 509,
                label: 'Tanımlar',
                slug: '/resource-inventory-management/definitions',
                order: 9,
                children: [
                    {
                        id: 50901,
                        label: 'Demirbaş Kategorileri',
                        slug: '/resource-inventory-management/definitions/asset-categories',
                    },
                    {
                        id: 50902,
                        label: 'Araç Markaları',
                        slug: '/resource-inventory-management/definitions/vehicle-brands',
                    },
                    {
                        id: 50903,
                        label: 'Bakım Türleri',
                        slug: '/resource-inventory-management/definitions/maintenance-types',
                    },
                    {
                        id: 50904,
                        label: 'Tedarikçi Firmalar',
                        slug: '/resource-inventory-management/definitions/supplier-companies',
                    },
                    {
                        id: 50905,
                        label: 'Birim Tanımları',
                        slug: '/resource-inventory-management/definitions/unit-definitions',
                    },
                    {
                        id: 50906,
                        label: 'Sürücü Listesi',
                        slug: '/resource-inventory-management/definitions/driver-list',
                    },
                    {
                        id: 50907,
                        label: 'Şablon Formlar',
                        slug: '/resource-inventory-management/definitions/templates',
                    },
                ],
            },
            {
                id: 510,
                label: 'Ayarlar',
                slug: '/resource-inventory-management/settings',
                order: 10,
                children: [
                    {
                        id: 51001,
                        label: 'Onay Mekanizması',
                        slug: '/resource-inventory-management/settings/approval-mechanism',
                    },
                    {
                        id: 51002,
                        label: 'Bildirim Ayarları',
                        slug: '/resource-inventory-management/settings/notifications',
                    },
                    {
                        id: 51003,
                        label: 'Barkod Sistemi',
                        slug: '/resource-inventory-management/settings/barcode-system',
                    },
                    {
                        id: 51004,
                        label: 'GPS Entegrasyonu',
                        slug: '/resource-inventory-management/settings/gps-integration',
                    },
                    {
                        id: 51005,
                        label: 'Yetki Matrisi',
                        slug: '/resource-inventory-management/settings/authorization-matrix',
                    },
                    {
                        id: 51006,
                        label: 'Amortisman Hesaplama',
                        slug: '/resource-inventory-management/settings/depreciation-calculation',
                    },
                ],
            },
        ],
    },
    {
        id: 6,
        label: 'Kurumsal ve Yönetim',
        slug: '/corporate-management',
        order: 6,
        isModule: false,
        children: [
            {
                id: 601,
                label: 'Kontrol Paneli',
                slug: '/corporate-management/dashboard',
                order: 1,
            },
            {
                id: 602,
                label: 'İnsan Kaynakları Yönetimi',
                slug: '/corporate-management/human-resources',
                order: 2,
                children: [
                    {
                        id: 60201,
                        label: 'Personel Yönetimi',
                        slug: '/corporate-management/human-resources/personel',
                        children: [
                            {
                                id: 6020101,
                                label: 'Personel Listesi',
                                slug: '/corporate-management/human-resources/personel/list',
                            },
                            {
                                id: 6020102,
                                label: 'Yeni Personel Ekle',
                                slug: '/corporate-management/human-resources/personel/new',
                            },
                            {
                                id: 6020103,
                                label: 'Personel Bilgileri',
                                slug: '/corporate-management/human-resources/personel/info',
                                children: [
                                    {
                                        id: 602010301,
                                        label: 'Kimlik Bilgileri',
                                        slug: '/corporate-management/human-resources/personel/info/identity',
                                    },
                                    {
                                        id: 602010302,
                                        label: 'İletişim Bilgileri',
                                        slug: '/corporate-management/human-resources/personel/info/contact',
                                    },
                                    {
                                        id: 602010303,
                                        label: 'Özlük Bilgileri',
                                        slug: '/corporate-management/human-resources/personel/info/personel-file',
                                    },
                                    {
                                        id: 602010304,
                                        label: 'Sicil No',
                                        slug: '/corporate-management/human-resources/personel/info/registry-number',
                                    },
                                    {
                                        id: 602010305,
                                        label: 'Kadro Bilgisi',
                                        slug: '/corporate-management/human-resources/personel/info/position',
                                    },
                                    {
                                        id: 602010306,
                                        label: 'Göreve Başlama Tarihi',
                                        slug: '/corporate-management/human-resources/personel/info/start-date',
                                    },
                                    {
                                        id: 602010307,
                                        label: 'Eğitim Durumu',
                                        slug: '/corporate-management/human-resources/personel/info/education',
                                    },
                                    {
                                        id: 602010308,
                                        label: 'Fotoğraf',
                                        slug: '/corporate-management/human-resources/personel/info/photo',
                                    },
                                ],
                            },
                            {
                                id: 6020104,
                                label: 'Aktif Personel',
                                slug: '/corporate-management/human-resources/personel/active',
                            },
                            {
                                id: 6020105,
                                label: 'Emekli Personel',
                                slug: '/corporate-management/human-resources/personel/retired',
                            },
                            {
                                id: 6020106,
                                label: 'Ayrılan Personel',
                                slug: '/corporate-management/human-resources/personel/resigned',
                            },
                            {
                                id: 6020107,
                                label: 'Personel Kartı',
                                slug: '/corporate-management/human-resources/personel/card',
                            },
                        ],
                    },
                    {
                        id: 60202,
                        label: 'İzin Yönetimi',
                        slug: '/corporate-management/human-resources/leave',
                        children: [
                            {
                                id: 6020201,
                                label: 'İzin Talepleri',
                                slug: '/corporate-management/human-resources/leave/requests',
                            },
                            {
                                id: 6020202,
                                label: 'Yeni İzin Talebi',
                                slug: '/corporate-management/human-resources/leave/new-request',
                            },
                            {
                                id: 6020203,
                                label: 'Bekleyen İzinler',
                                slug: '/corporate-management/human-resources/leave/pending',
                            },
                            {
                                id: 6020204,
                                label: 'Onaylanan İzinler',
                                slug: '/corporate-management/human-resources/leave/approved',
                            },
                            {
                                id: 6020205,
                                label: 'Red Edilen İzinler',
                                slug: '/corporate-management/human-resources/leave/rejected',
                            },
                            {
                                id: 6020206,
                                label: 'İzin Tipleri',
                                slug: '/corporate-management/human-resources/leave/types',
                                children: [
                                    {
                                        id: 602020601,
                                        label: 'Yıllık İzin',
                                        slug: '/corporate-management/human-resources/leave/types/annual',
                                    },
                                    {
                                        id: 602020602,
                                        label: 'Mazeret İzni',
                                        slug: '/corporate-management/human-resources/leave/types/excuse',
                                    },
                                    {
                                        id: 602020603,
                                        label: 'Hastalık İzni',
                                        slug: '/corporate-management/human-resources/leave/types/sick',
                                    },
                                    {
                                        id: 602020604,
                                        label: 'Doğum İzni',
                                        slug: '/corporate-management/human-resources/leave/types/maternity',
                                    },
                                    {
                                        id: 602020605,
                                        label: 'Ölüm İzni',
                                        slug: '/corporate-management/human-resources/leave/types/bereavement',
                                    },
                                    {
                                        id: 602020606,
                                        label: 'Evlilik İzni',
                                        slug: '/corporate-management/human-resources/leave/types/marriage',
                                    },
                                    {
                                        id: 602020607,
                                        label: 'Ücretsiz İzin',
                                        slug: '/corporate-management/human-resources/leave/types/unpaid',
                                    },
                                ],
                            },
                            {
                                id: 6020207,
                                label: 'İzin Bakiyeleri',
                                slug: '/corporate-management/human-resources/leave/balances',
                            },
                            {
                                id: 6020208,
                                label: 'İzin Takvimi',
                                slug: '/corporate-management/human-resources/leave/calendar',
                            },
                        ],
                    },
                    {
                        id: 60203,
                        label: 'Mesai Yönetimi',
                        slug: '/corporate-management/human-resources/overtime',
                        children: [
                            {
                                id: 6020301,
                                label: 'Günlük Mesai',
                                slug: '/corporate-management/human-resources/overtime/daily',
                            },
                            {
                                id: 6020302,
                                label: 'Haftalık/Aylık Özet',
                                slug: '/corporate-management/human-resources/overtime/weekly-monthly-summary',
                            },
                            {
                                id: 6020303,
                                label: 'Fazla Mesai Talepleri',
                                slug: '/corporate-management/human-resources/overtime/overtime-requests',
                            },
                            {
                                id: 6020304,
                                label: 'Fazla Mesai Onayları',
                                slug: '/corporate-management/human-resources/overtime/overtime-approvals',
                            },
                            {
                                id: 6020305,
                                label: 'Vardiya Yönetimi',
                                slug: '/corporate-management/human-resources/overtime/shift-management',
                            },
                            {
                                id: 6020306,
                                label: 'Vardiya Planlaması',
                                slug: '/corporate-management/human-resources/overtime/shift-planning',
                            },
                            {
                                id: 6020307,
                                label: 'Devir Teslim',
                                slug: '/corporate-management/human-resources/overtime/handover',
                            },
                            {
                                id: 6020308,
                                label: 'Mesai Raporları',
                                slug: '/corporate-management/human-resources/overtime/reports',
                            },
                        ],
                    },
                    {
                        id: 60204,
                        label: 'Puantaj Sistemi',
                        slug: '/corporate-management/human-resources/attendance',
                        children: [
                            {
                                id: 6020401,
                                label: 'Giriş/Çıkış Kayıtları',
                                slug: '/corporate-management/human-resources/attendance/entry-exit-records',
                            },
                            {
                                id: 6020402,
                                label: 'Geç Kalma Kayıtları',
                                slug: '/corporate-management/human-resources/attendance/late-records',
                            },
                            {
                                id: 6020403,
                                label: 'Eksik Puantaj',
                                slug: '/corporate-management/human-resources/attendance/missing',
                            },
                            {
                                id: 6020404,
                                label: 'Düzeltme Talepleri',
                                slug: '/corporate-management/human-resources/attendance/correction-requests',
                            },
                        ],
                    },
                    {
                        id: 60205,
                        label: 'Maaş ve Özlük',
                        slug: '/corporate-management/human-resources/payroll',
                        children: [
                            {
                                id: 6020501,
                                label: 'Maaş Hesaplama',
                                slug: '/corporate-management/human-resources/payroll/calculation',
                            },
                            {
                                id: 6020502,
                                label: 'Maaş Bordrolar',
                                slug: '/corporate-management/human-resources/payroll/payslips',
                            },
                            {
                                id: 6020503,
                                label: 'Ek Ödemeler',
                                slug: '/corporate-management/human-resources/payroll/additional-payments',
                            },
                            {
                                id: 6020504,
                                label: 'Kesintiler',
                                slug: '/corporate-management/human-resources/payroll/deductions',
                            },
                            {
                                id: 6020505,
                                label: 'AGİ İşlemleri',
                                slug: '/corporate-management/human-resources/payroll/minimum-wage-support',
                            },
                            {
                                id: 6020506,
                                label: 'Vergi İadesi',
                                slug: '/corporate-management/human-resources/payroll/tax-refund',
                            },
                            {
                                id: 6020507,
                                label: 'SGK İşlemleri',
                                slug: '/corporate-management/human-resources/payroll/social-security',
                            },
                        ],
                    },
                    {
                        id: 60206,
                        label: 'Performans Değerlendirme',
                        slug: '/corporate-management/human-resources/performance',
                        children: [
                            {
                                id: 6020601,
                                label: 'Değerlendirme Kriterleri',
                                slug: '/corporate-management/human-resources/performance/criteria',
                            },
                            {
                                id: 6020602,
                                label: 'Periyodik Değerlendirme',
                                slug: '/corporate-management/human-resources/performance/periodic-evaluation',
                            },
                            {
                                id: 6020603,
                                label: '360 Derece Değerlendirme',
                                slug: '/corporate-management/human-resources/performance/360-evaluation',
                            },
                            {
                                id: 6020604,
                                label: 'Hedef Belirleme',
                                slug: '/corporate-management/human-resources/performance/goal-setting',
                            },
                            {
                                id: 6020605,
                                label: 'Hedef Takibi',
                                slug: '/corporate-management/human-resources/performance/goal-tracking',
                            },
                            {
                                id: 6020606,
                                label: 'Performans Raporları',
                                slug: '/corporate-management/human-resources/performance/reports',
                            },
                        ],
                    },
                    {
                        id: 60207,
                        label: 'Eğitim Yönetimi',
                        slug: '/corporate-management/human-resources/training',
                        children: [
                            {
                                id: 6020701,
                                label: 'Eğitim Planları',
                                slug: '/corporate-management/human-resources/training/plans',
                            },
                            {
                                id: 6020702,
                                label: 'Eğitim Talepleri',
                                slug: '/corporate-management/human-resources/training/requests',
                            },
                            {
                                id: 6020703,
                                label: 'Eğitim Katılımı',
                                slug: '/corporate-management/human-resources/training/participation',
                            },
                            {
                                id: 6020704,
                                label: 'Sertifikalar',
                                slug: '/corporate-management/human-resources/training/certificates',
                            },
                            {
                                id: 6020705,
                                label: 'Eğitim Bütçesi',
                                slug: '/corporate-management/human-resources/training/budget',
                            },
                            {
                                id: 6020706,
                                label: 'Eğitim Raporları',
                                slug: '/corporate-management/human-resources/training/reports',
                            },
                        ],
                    },
                    {
                        id: 60208,
                        label: 'Disiplin İşlemleri',
                        slug: '/corporate-management/human-resources/disciplinary',
                        children: [
                            {
                                id: 6020801,
                                label: 'Disiplin Kayıtları',
                                slug: '/corporate-management/human-resources/disciplinary/records',
                            },
                            {
                                id: 6020802,
                                label: 'Uyarı İşlemleri',
                                slug: '/corporate-management/human-resources/disciplinary/warnings',
                            },
                            {
                                id: 6020803,
                                label: 'Disiplin Soruşturmaları',
                                slug: '/corporate-management/human-resources/disciplinary/investigations',
                            },
                            {
                                id: 6020804,
                                label: 'Ceza İşlemleri',
                                slug: '/corporate-management/human-resources/disciplinary/penalties',
                            },
                        ],
                    },
                    {
                        id: 60209,
                        label: 'İşe Alım Süreci',
                        slug: '/corporate-management/human-resources/recruitment',
                        children: [
                            {
                                id: 6020901,
                                label: 'İlan Yönetimi',
                                slug: '/corporate-management/human-resources/recruitment/job-posting',
                            },
                            {
                                id: 6020902,
                                label: 'Başvurular',
                                slug: '/corporate-management/human-resources/recruitment/applications',
                            },
                            {
                                id: 6020903,
                                label: 'Mülakatlar',
                                slug: '/corporate-management/human-resources/recruitment/interviews',
                            },
                            {
                                id: 6020904,
                                label: 'Değerlendirme',
                                slug: '/corporate-management/human-resources/recruitment/evaluation',
                            },
                            {
                                id: 6020905,
                                label: 'İşe Başlatma',
                                slug: '/corporate-management/human-resources/recruitment/onboarding',
                            },
                        ],
                    },
                    {
                        id: 60210,
                        label: 'İK Raporları',
                        slug: '/corporate-management/human-resources/reports',
                    },
                ],
            },
            {
                id: 603,
                label: 'Meclis Yönetim Süreci',
                slug: '/corporate-management/council',
                order: 3,
                children: [
                    {
                        id: 60301,
                        label: 'Meclis Üyeleri',
                        slug: '/corporate-management/council/members',
                        children: [
                            {
                                id: 6030101,
                                label: 'Üye Listesi',
                                slug: '/corporate-management/council/members/list',
                            },
                            {
                                id: 6030102,
                                label: 'Komisyonlar',
                                slug: '/corporate-management/council/members/commissions',
                            },
                            {
                                id: 6030103,
                                label: 'Görev Dağılımı',
                                slug: '/corporate-management/council/members/task-distribution',
                            },
                            {
                                id: 6030104,
                                label: 'İletişim Bilgileri',
                                slug: '/corporate-management/council/members/contact-info',
                            },
                        ],
                    },
                    {
                        id: 60302,
                        label: 'Meclis Toplantıları',
                        slug: '/corporate-management/council/meetings',
                        children: [
                            {
                                id: 6030201,
                                label: 'Toplantı Takvimi',
                                slug: '/corporate-management/council/meetings/calendar',
                            },
                            {
                                id: 6030202,
                                label: 'Toplantı Çağrısı',
                                slug: '/corporate-management/council/meetings/call',
                            },
                            {
                                id: 6030203,
                                label: 'Gündem Hazırlama',
                                slug: '/corporate-management/council/meetings/agenda-preparation',
                            },
                            {
                                id: 6030204,
                                label: 'Gündem Maddeleri',
                                slug: '/corporate-management/council/meetings/agenda-items',
                            },
                            {
                                id: 6030205,
                                label: 'Ek Gündem',
                                slug: '/corporate-management/council/meetings/additional-agenda',
                            },
                            {
                                id: 6030206,
                                label: 'Yoklama',
                                slug: '/corporate-management/council/meetings/attendance',
                            },
                            {
                                id: 6030207,
                                label: 'Tutanak',
                                slug: '/corporate-management/council/meetings/minutes',
                            },
                            {
                                id: 6030208,
                                label: 'Toplantı Arşivi',
                                slug: '/corporate-management/council/meetings/archive',
                            },
                        ],
                    },
                    {
                        id: 60303,
                        label: 'Karar Yönetimi',
                        slug: '/corporate-management/council/decisions',
                        children: [
                            {
                                id: 6030301,
                                label: 'Karar Listesi',
                                slug: '/corporate-management/council/decisions/list',
                            },
                            {
                                id: 6030302,
                                label: 'Karar Tasarısı Hazırlama',
                                slug: '/corporate-management/council/decisions/draft-preparation',
                            },
                            {
                                id: 6030303,
                                label: 'Oylamalar',
                                slug: '/corporate-management/council/decisions/voting',
                            },
                            {
                                id: 6030304,
                                label: 'Kabul Edilen Kararlar',
                                slug: '/corporate-management/council/decisions/accepted',
                            },
                            {
                                id: 6030305,
                                label: 'Red Edilen Kararlar',
                                slug: '/corporate-management/council/decisions/rejected',
                            },
                            {
                                id: 6030306,
                                label: 'Karar Tebligatı',
                                slug: '/corporate-management/council/decisions/notification',
                            },
                            {
                                id: 6030307,
                                label: 'Karar Takibi',
                                slug: '/corporate-management/council/decisions/tracking',
                            },
                            {
                                id: 6030308,
                                label: 'Karar Arşivi',
                                slug: '/corporate-management/council/decisions/archive',
                            },
                        ],
                    },
                    {
                        id: 60304,
                        label: 'Komisyon Çalışmaları',
                        slug: '/corporate-management/council/commission',
                        children: [
                            {
                                id: 6030401,
                                label: 'Komisyon Listesi',
                                slug: '/corporate-management/council/commission/list',
                            },
                            {
                                id: 6030402,
                                label: 'Komisyon Toplantıları',
                                slug: '/corporate-management/council/commission/meetings',
                            },
                            {
                                id: 6030403,
                                label: 'Komisyon Raporları',
                                slug: '/corporate-management/council/commission/reports',
                            },
                            {
                                id: 6030404,
                                label: 'Karar Önerileri',
                                slug: '/corporate-management/council/commission/decision-proposals',
                            },
                        ],
                    },
                    {
                        id: 60305,
                        label: 'Encümen İşlemleri',
                        slug: '/corporate-management/council/executive-committee',
                        children: [
                            {
                                id: 6030501,
                                label: 'Encümen Üyeleri',
                                slug: '/corporate-management/council/executive-committee/members',
                            },
                            {
                                id: 6030502,
                                label: 'Encümen Toplantıları',
                                slug: '/corporate-management/council/executive-committee/meetings',
                            },
                            {
                                id: 6030503,
                                label: 'Encümen Kararları',
                                slug: '/corporate-management/council/executive-committee/decisions',
                            },
                            {
                                id: 6030504,
                                label: 'Karar Takibi',
                                slug: '/corporate-management/council/executive-committee/decision-tracking',
                            },
                        ],
                    },
                    {
                        id: 60306,
                        label: 'Meclis Raporları',
                        slug: '/corporate-management/council/reports',
                    },
                ],
            },
            {
                id: 604,
                label: 'Yönetim Bilgi Sistemi',
                slug: '/corporate-management/management-info-system',
                order: 4,
                children: [
                    {
                        id: 60401,
                        label: 'Kurumsal Dashboard',
                        slug: '/corporate-management/management-info-system/corporate-dashboard',
                    },
                    {
                        id: 60402,
                        label: 'KPI Yönetimi',
                        slug: '/corporate-management/management-info-system/kpi',
                        children: [
                            {
                                id: 6040201,
                                label: 'KPI Tanımlama',
                                slug: '/corporate-management/management-info-system/kpi/definition',
                            },
                            {
                                id: 6040202,
                                label: 'Hedef Belirleme',
                                slug: '/corporate-management/management-info-system/kpi/goal-setting',
                            },
                            {
                                id: 6040203,
                                label: 'Gerçekleşme Takibi',
                                slug: '/corporate-management/management-info-system/kpi/realization-tracking',
                            },
                            {
                                id: 6040204,
                                label: 'Sapma Analizi',
                                slug: '/corporate-management/management-info-system/kpi/deviation-analysis',
                            },
                            {
                                id: 6040205,
                                label: 'KPI Raporları',
                                slug: '/corporate-management/management-info-system/kpi/reports',
                            },
                        ],
                    },
                    {
                        id: 60403,
                        label: 'Stratejik Plan',
                        slug: '/corporate-management/management-info-system/strategic-plan',
                        children: [
                            {
                                id: 6040301,
                                label: 'Stratejik Hedefler',
                                slug: '/corporate-management/management-info-system/strategic-plan/goals',
                            },
                            {
                                id: 6040302,
                                label: 'Faaliyet Planı',
                                slug: '/corporate-management/management-info-system/strategic-plan/activity-plan',
                            },
                            {
                                id: 6040303,
                                label: 'Bütçe İlişkilendirme',
                                slug: '/corporate-management/management-info-system/strategic-plan/budget-linking',
                            },
                            {
                                id: 6040304,
                                label: 'İlerleme Takibi',
                                slug: '/corporate-management/management-info-system/strategic-plan/progress-tracking',
                            },
                            {
                                id: 6040305,
                                label: 'Değerlendirme',
                                slug: '/corporate-management/management-info-system/strategic-plan/evaluation',
                            },
                        ],
                    },
                    {
                        id: 60404,
                        label: 'Performans Programı',
                        slug: '/corporate-management/management-info-system/performance-program',
                        children: [
                            {
                                id: 6040401,
                                label: 'Program Hazırlama',
                                slug: '/corporate-management/management-info-system/performance-program/preparation',
                            },
                            {
                                id: 6040402,
                                label: 'Hedef ve Göstergeler',
                                slug: '/corporate-management/management-info-system/performance-program/goals-indicators',
                            },
                            {
                                id: 6040403,
                                label: 'İzleme ve Değerlendirme',
                                slug: '/corporate-management/management-info-system/performance-program/monitoring-evaluation',
                            },
                            {
                                id: 6040404,
                                label: 'Yıllık Raporlama',
                                slug: '/corporate-management/management-info-system/performance-program/annual-reporting',
                            },
                        ],
                    },
                    {
                        id: 60405,
                        label: 'Risk Yönetimi',
                        slug: '/corporate-management/management-info-system/risk-management',
                        children: [
                            {
                                id: 6040501,
                                label: 'Risk Envanteri',
                                slug: '/corporate-management/management-info-system/risk-management/inventory',
                            },
                            {
                                id: 6040502,
                                label: 'Risk Değerlendirme',
                                slug: '/corporate-management/management-info-system/risk-management/assessment',
                            },
                            {
                                id: 6040503,
                                label: 'Önlem Planları',
                                slug: '/corporate-management/management-info-system/risk-management/mitigation-plans',
                            },
                            {
                                id: 6040504,
                                label: 'Risk İzleme',
                                slug: '/corporate-management/management-info-system/risk-management/monitoring',
                            },
                        ],
                    },
                    {
                        id: 60406,
                        label: 'İç Kontrol',
                        slug: '/corporate-management/management-info-system/internal-control',
                        children: [
                            {
                                id: 6040601,
                                label: 'Kontrol Faaliyetleri',
                                slug: '/corporate-management/management-info-system/internal-control/activities',
                            },
                            {
                                id: 6040602,
                                label: 'Denetim Planı',
                                slug: '/corporate-management/management-info-system/internal-control/audit-plan',
                            },
                            {
                                id: 6040603,
                                label: 'Denetim Raporları',
                                slug: '/corporate-management/management-info-system/internal-control/audit-reports',
                            },
                            {
                                id: 6040604,
                                label: 'Aksiyon Takibi',
                                slug: '/corporate-management/management-info-system/internal-control/action-tracking',
                            },
                        ],
                    },
                    {
                        id: 60407,
                        label: 'Yönetim Raporları',
                        slug: '/corporate-management/management-info-system/reports',
                    },
                ],
            },
            {
                id: 605,
                label: 'Evrak Yönetimi (EBYS)',
                slug: '/corporate-management/document-management',
                order: 5,
                children: [
                    {
                        id: 60501,
                        label: 'Gelen Evrak',
                        slug: '/corporate-management/document-management/incoming',
                        children: [
                            {
                                id: 6050101,
                                label: 'Kayıt İşlemleri',
                                slug: '/corporate-management/document-management/incoming/registration',
                            },
                            {
                                id: 6050102,
                                label: 'Havale İşlemleri',
                                slug: '/corporate-management/document-management/incoming/assignment',
                            },
                            {
                                id: 6050103,
                                label: 'Zimmet Takibi',
                                slug: '/corporate-management/document-management/incoming/custody-tracking',
                            },
                            {
                                id: 6050104,
                                label: 'İşlem Geçmişi',
                                slug: '/corporate-management/document-management/incoming/history',
                            },
                        ],
                    },
                    {
                        id: 60502,
                        label: 'Giden Evrak',
                        slug: '/corporate-management/document-management/outgoing',
                        children: [
                            {
                                id: 6050201,
                                label: 'Evrak Hazırlama',
                                slug: '/corporate-management/document-management/outgoing/preparation',
                            },
                            {
                                id: 6050202,
                                label: 'İmza Onayı',
                                slug: '/corporate-management/document-management/outgoing/signature-approval',
                            },
                            {
                                id: 6050203,
                                label: 'Gönderim İşlemleri',
                                slug: '/corporate-management/document-management/outgoing/dispatch',
                            },
                            {
                                id: 6050204,
                                label: 'Tebligat Takibi',
                                slug: '/corporate-management/document-management/outgoing/notification-tracking',
                            },
                        ],
                    },
                    {
                        id: 60503,
                        label: 'İç Yazışma',
                        slug: '/corporate-management/document-management/internal',
                        children: [
                            {
                                id: 6050301,
                                label: 'Birimler Arası Yazışma',
                                slug: '/corporate-management/document-management/internal/interdepartmental',
                            },
                            {
                                id: 6050302,
                                label: 'Genelge/Duyuru',
                                slug: '/corporate-management/document-management/internal/circular-announcement',
                            },
                            {
                                id: 6050303,
                                label: 'Not/Bilgi',
                                slug: '/corporate-management/document-management/internal/note-info',
                            },
                        ],
                    },
                    {
                        id: 60504,
                        label: 'Dosya Yönetimi',
                        slug: '/corporate-management/document-management/file-management',
                        children: [
                            {
                                id: 6050401,
                                label: 'Dosya Oluşturma',
                                slug: '/corporate-management/document-management/file-management/creation',
                            },
                            {
                                id: 6050402,
                                label: 'Evrak Ekleme',
                                slug: '/corporate-management/document-management/file-management/add-document',
                            },
                            {
                                id: 6050403,
                                label: 'Dosya Transferi',
                                slug: '/corporate-management/document-management/file-management/transfer',
                            },
                            {
                                id: 6050404,
                                label: 'Dosya Arşivleme',
                                slug: '/corporate-management/document-management/file-management/archiving',
                            },
                        ],
                    },
                    {
                        id: 60505,
                        label: 'İmza Yönetimi',
                        slug: '/corporate-management/document-management/signature',
                        children: [
                            {
                                id: 6050501,
                                label: 'Dijital İmza',
                                slug: '/corporate-management/document-management/signature/digital',
                            },
                            {
                                id: 6050502,
                                label: 'E-imza',
                                slug: '/corporate-management/document-management/signature/e-signature',
                            },
                            {
                                id: 6050503,
                                label: 'Onay Akışı',
                                slug: '/corporate-management/document-management/signature/approval-flow',
                            },
                            {
                                id: 6050504,
                                label: 'İmza Yetkisi',
                                slug: '/corporate-management/document-management/signature/authority',
                            },
                        ],
                    },
                    {
                        id: 60506,
                        label: 'Arşiv Yönetimi',
                        slug: '/corporate-management/document-management/archive',
                        children: [
                            {
                                id: 6050601,
                                label: 'Arşivleme',
                                slug: '/corporate-management/document-management/archive/archiving',
                            },
                            {
                                id: 6050602,
                                label: 'Saklama Süresi',
                                slug: '/corporate-management/document-management/archive/retention-period',
                            },
                            {
                                id: 6050603,
                                label: 'İmha İşlemleri',
                                slug: '/corporate-management/document-management/archive/destruction',
                            },
                            {
                                id: 6050604,
                                label: 'Arşiv Arama',
                                slug: '/corporate-management/document-management/archive/search',
                            },
                        ],
                    },
                    {
                        id: 60507,
                        label: 'Evrak Raporları',
                        slug: '/corporate-management/document-management/reports',
                    },
                ],
            },
            {
                id: 606,
                label: 'Özel Kalem Hizmetleri',
                slug: '/corporate-management/private-office',
                order: 6,
                children: [
                    {
                        id: 60601,
                        label: 'Randevu Yönetimi',
                        slug: '/corporate-management/private-office/appointment',
                        children: [
                            {
                                id: 6060101,
                                label: 'Randevu Talepleri',
                                slug: '/corporate-management/private-office/appointment/requests',
                            },
                            {
                                id: 6060102,
                                label: 'Randevu Takvimi',
                                slug: '/corporate-management/private-office/appointment/calendar',
                            },
                            {
                                id: 6060103,
                                label: 'Onaylanan Randevular',
                                slug: '/corporate-management/private-office/appointment/approved',
                            },
                            {
                                id: 6060104,
                                label: 'Red Edilen Randevular',
                                slug: '/corporate-management/private-office/appointment/rejected',
                            },
                            {
                                id: 6060105,
                                label: 'Randevu Hatırlatma',
                                slug: '/corporate-management/private-office/appointment/reminder',
                            },
                            {
                                id: 6060106,
                                label: 'Randevu Raporları',
                                slug: '/corporate-management/private-office/appointment/reports',
                            },
                        ],
                    },
                    {
                        id: 60602,
                        label: 'Protokol İşlemleri',
                        slug: '/corporate-management/private-office/protocol',
                        children: [
                            {
                                id: 6060201,
                                label: 'Protokol Listesi',
                                slug: '/corporate-management/private-office/protocol/list',
                            },
                            {
                                id: 6060202,
                                label: 'Tören Organizasyonu',
                                slug: '/corporate-management/private-office/protocol/ceremony-organization',
                            },
                            {
                                id: 6060203,
                                label: 'Açılış/Temel Atma',
                                slug: '/corporate-management/private-office/protocol/opening-groundbreaking',
                            },
                            {
                                id: 6060204,
                                label: 'Davetiye Gönderimi',
                                slug: '/corporate-management/private-office/protocol/invitation-dispatch',
                            },
                            {
                                id: 6060205,
                                label: 'Katılımcı Listesi',
                                slug: '/corporate-management/private-office/protocol/participant-list',
                            },
                            {
                                id: 6060206,
                                label: 'Protokol Sıralaması',
                                slug: '/corporate-management/private-office/protocol/protocol-order',
                            },
                        ],
                    },
                    {
                        id: 60603,
                        label: 'Ziyaret Yönetimi',
                        slug: '/corporate-management/private-office/visit',
                        children: [
                            {
                                id: 6060301,
                                label: 'Ziyaret Talepleri',
                                slug: '/corporate-management/private-office/visit/requests',
                            },
                            {
                                id: 6060302,
                                label: 'Ziyaret Planlaması',
                                slug: '/corporate-management/private-office/visit/planning',
                            },
                            {
                                id: 6060303,
                                label: 'Karşılama Organizasyonu',
                                slug: '/corporate-management/private-office/visit/welcoming-organization',
                            },
                            {
                                id: 6060304,
                                label: 'Hediye Yönetimi',
                                slug: '/corporate-management/private-office/visit/gift-management',
                            },
                            {
                                id: 6060305,
                                label: 'Ziyaret Raporları',
                                slug: '/corporate-management/private-office/visit/reports',
                            },
                        ],
                    },
                    {
                        id: 60604,
                        label: 'Tören ve Etkinlikler',
                        slug: '/corporate-management/private-office/ceremony-events',
                        children: [
                            {
                                id: 6060401,
                                label: 'Tören Takvimi',
                                slug: '/corporate-management/private-office/ceremony-events/calendar',
                            },
                            {
                                id: 6060402,
                                label: 'Organizasyon Planı',
                                slug: '/corporate-management/private-office/ceremony-events/organization-plan',
                            },
                            {
                                id: 6060403,
                                label: 'Davet Listesi',
                                slug: '/corporate-management/private-office/ceremony-events/guest-list',
                            },
                            {
                                id: 6060404,
                                label: 'Lojistik Planlama',
                                slug: '/corporate-management/private-office/ceremony-events/logistics-planning',
                            },
                            {
                                id: 6060405,
                                label: 'Değerlendirme',
                                slug: '/corporate-management/private-office/ceremony-events/evaluation',
                            },
                        ],
                    },
                    {
                        id: 60605,
                        label: 'Gündem Yönetimi',
                        slug: '/corporate-management/private-office/agenda',
                        children: [
                            {
                                id: 6060501,
                                label: 'Günlük Gündem',
                                slug: '/corporate-management/private-office/agenda/daily',
                            },
                            {
                                id: 6060502,
                                label: 'Haftalık Program',
                                slug: '/corporate-management/private-office/agenda/weekly',
                            },
                            {
                                id: 6060503,
                                label: 'Aylık Planlama',
                                slug: '/corporate-management/private-office/agenda/monthly',
                            },
                            {
                                id: 6060504,
                                label: 'Hatırlatmalar',
                                slug: '/corporate-management/private-office/agenda/reminders',
                            },
                        ],
                    },
                    {
                        id: 60606,
                        label: 'Hediye ve İkram',
                        slug: '/corporate-management/private-office/gift-hospitality',
                        children: [
                            {
                                id: 6060601,
                                label: 'Hediye Envanteri',
                                slug: '/corporate-management/private-office/gift-hospitality/gift-inventory',
                            },
                            {
                                id: 6060602,
                                label: 'Hediye Dağıtım',
                                slug: '/corporate-management/private-office/gift-hospitality/gift-distribution',
                            },
                            {
                                id: 6060603,
                                label: 'İkram Planlaması',
                                slug: '/corporate-management/private-office/gift-hospitality/hospitality-planning',
                            },
                        ],
                    },
                ],
            },
            {
                id: 607,
                label: 'Hukuk İşlemleri',
                slug: '/corporate-management/legal',
                order: 7,
                children: [
                    {
                        id: 60701,
                        label: 'Dava Yönetimi',
                        slug: '/corporate-management/legal/litigation',
                        children: [
                            {
                                id: 6070101,
                                label: 'Dava Listesi',
                                slug: '/corporate-management/legal/litigation/list',
                            },
                            {
                                id: 6070102,
                                label: 'Yeni Dava Kaydı',
                                slug: '/corporate-management/legal/litigation/new-case',
                            },
                            {
                                id: 6070103,
                                label: 'Aktif Davalar',
                                slug: '/corporate-management/legal/litigation/active',
                            },
                            {
                                id: 6070104,
                                label: 'Açılan Davalar (Belediye Davacı)',
                                slug: '/corporate-management/legal/litigation/plaintiff',
                            },
                            {
                                id: 6070105,
                                label: 'Açılan Davalar (Belediye Davalı)',
                                slug: '/corporate-management/legal/litigation/defendant',
                            },
                            {
                                id: 6070106,
                                label: 'Duruşma Takvimleri',
                                slug: '/corporate-management/legal/litigation/hearing-calendar',
                            },
                            {
                                id: 6070107,
                                label: 'Duruşma Tutanakları',
                                slug: '/corporate-management/legal/litigation/hearing-minutes',
                            },
                            {
                                id: 6070108,
                                label: 'Karar Takibi',
                                slug: '/corporate-management/legal/litigation/decision-tracking',
                            },
                            {
                                id: 6070109,
                                label: 'İstinaf/Temyiz',
                                slug: '/corporate-management/legal/litigation/appeal',
                            },
                            {
                                id: 6070110,
                                label: 'Sonuçlanan Davalar',
                                slug: '/corporate-management/legal/litigation/concluded',
                            },
                            {
                                id: 6070111,
                                label: 'Dava Arşivi',
                                slug: '/corporate-management/legal/litigation/archive',
                            },
                        ],
                    },
                    {
                        id: 60702,
                        label: 'İcra Takip',
                        slug: '/corporate-management/legal/enforcement',
                        children: [
                            {
                                id: 6070201,
                                label: 'İcra Dosyaları',
                                slug: '/corporate-management/legal/enforcement/files',
                            },
                            {
                                id: 6070202,
                                label: 'Yeni İcra Talebi',
                                slug: '/corporate-management/legal/enforcement/new-request',
                            },
                            {
                                id: 6070203,
                                label: 'Takip Aşamasında',
                                slug: '/corporate-management/legal/enforcement/in-progress',
                            },
                            {
                                id: 6070204,
                                label: 'Tahsilat Takibi',
                                slug: '/corporate-management/legal/enforcement/collection-tracking',
                            },
                            {
                                id: 6070205,
                                label: 'Haciz İşlemleri',
                                slug: '/corporate-management/legal/enforcement/seizure',
                            },
                            {
                                id: 6070206,
                                label: 'İcra Raporları',
                                slug: '/corporate-management/legal/enforcement/reports',
                            },
                        ],
                    },
                    {
                        id: 60703,
                        label: 'Sözleşme Yönetimi',
                        slug: '/corporate-management/legal/contract',
                        children: [
                            {
                                id: 6070301,
                                label: 'Sözleşme Listesi',
                                slug: '/corporate-management/legal/contract/list',
                            },
                            {
                                id: 6070302,
                                label: 'Yeni Sözleşme Hazırla',
                                slug: '/corporate-management/legal/contract/new',
                            },
                            {
                                id: 6070303,
                                label: 'Sözleşme Şablonları',
                                slug: '/corporate-management/legal/contract/templates',
                            },
                            {
                                id: 6070304,
                                label: 'Aktif Sözleşmeler',
                                slug: '/corporate-management/legal/contract/active',
                            },
                            {
                                id: 6070305,
                                label: 'Süresi Dolacak Sözleşmeler',
                                slug: '/corporate-management/legal/contract/expiring',
                            },
                            {
                                id: 6070306,
                                label: 'Yenileme İşlemleri',
                                slug: '/corporate-management/legal/contract/renewal',
                            },
                            {
                                id: 6070307,
                                label: 'Fesih İşlemleri',
                                slug: '/corporate-management/legal/contract/termination',
                            }, {
                                id: 6070308,
                                label: 'Sona Eren Sözleşmeler',
                                slug: '/corporate-management/legal/contract/expired',
                            },
                            {
                                id: 6070309,
                                label: 'Sözleşme Arşivi',
                                slug: '/corporate-management/legal/contract/archive',
                            },
                        ],
                    },
                    {
                        id: 60704,
                        label: 'Hukuki Görüş/Mütalaa',
                        slug: '/corporate-management/legal/opinion',
                        children: [
                            {
                                id: 6070401,
                                label: 'Görüş Talepleri',
                                slug: '/corporate-management/legal/opinion/requests',
                            },
                            {
                                id: 6070402,
                                label: 'Mütalaa Hazırlama',
                                slug: '/corporate-management/legal/opinion/preparation',
                            },
                            {
                                id: 6070403,
                                label: 'Görüş Arşivi',
                                slug: '/corporate-management/legal/opinion/archive',
                            },
                            {
                                id: 6070404,
                                label: 'Yasal Danışmanlık',
                                slug: '/corporate-management/legal/opinion/legal-consultancy',
                            },
                        ],
                    },
                    {
                        id: 60705,
                        label: 'Mevzuat Takibi',
                        slug: '/corporate-management/legal/legislation',
                        children: [
                            {
                                id: 6070501,
                                label: 'Kanun/Yönetmelik',
                                slug: '/corporate-management/legal/legislation/laws-regulations',
                            },
                            {
                                id: 6070502,
                                label: 'Genelge/Tebliğ',
                                slug: '/corporate-management/legal/legislation/circulars-communiques',
                            },
                            {
                                id: 6070503,
                                label: 'Mahkeme İçtihatları',
                                slug: '/corporate-management/legal/legislation/court-precedents',
                            },
                            {
                                id: 6070504,
                                label: 'Mevzuat Arşivi',
                                slug: '/corporate-management/legal/legislation/archive',
                            },
                        ],
                    },
                    {
                        id: 60706,
                        label: 'Hukuk Raporları',
                        slug: '/corporate-management/legal/reports',
                    },
                ],
            },
            {
                id: 608,
                label: 'Raporlar',
                slug: '/corporate-management/reports',
                order: 8,
                children: [
                    {
                        id: 60801,
                        label: 'İK Raporları',
                        slug: '/corporate-management/reports/hr',
                    },
                    {
                        id: 60802,
                        label: 'Meclis Karar Raporları',
                        slug: '/corporate-management/reports/council-decisions',
                    },
                    {
                        id: 60803,
                        label: 'Evrak Akış Raporları',
                        slug: '/corporate-management/reports/document-flow',
                    },
                    {
                        id: 60804,
                        label: 'Hukuk İstatistikleri',
                        slug: '/corporate-management/reports/legal-statistics',
                    },
                    {
                        id: 60805,
                        label: 'KPI Raporları',
                        slug: '/corporate-management/reports/kpi',
                    },
                    {
                        id: 60806,
                        label: 'Performans Raporları',
                        slug: '/corporate-management/reports/performance',
                    },
                    {
                        id: 60807,
                        label: 'Özel Rapor Oluştur',
                        slug: '/corporate-management/reports/custom',
                    },
                ],
            },
            {
                id: 609,
                label: 'Tanımlar',
                slug: '/corporate-management/definitions',
                order: 9,
                children: [
                    {
                        id: 60901,
                        label: 'Departman/Birim Tanımları',
                        slug: '/corporate-management/definitions/departments',
                    },
                    {
                        id: 60902,
                        label: 'Kadro Tanımları',
                        slug: '/corporate-management/definitions/positions',
                    },
                    {
                        id: 60903,
                        label: 'Unvan Tanımları',
                        slug: '/corporate-management/definitions/titles',
                    },
                    {
                        id: 60904,
                        label: 'İzin Türleri',
                        slug: '/corporate-management/definitions/leave-types',
                    },
                    {
                        id: 60905,
                        label: 'Komisyon Tanımları',
                        slug: '/corporate-management/definitions/commissions',
                    },
                    {
                        id: 60906,
                        label: 'Evrak Türleri',
                        slug: '/corporate-management/definitions/document-types',
                    },
                    {
                        id: 60907,
                        label: 'Dava Türleri',
                        slug: '/corporate-management/definitions/case-types',
                    },
                    {
                        id: 60908,
                        label: 'Şablon Dökümanlar',
                        slug: '/corporate-management/definitions/templates',
                    },
                ],
            },
            {
                id: 610,
                label: 'Ayarlar',
                slug: '/corporate-management/settings',
                order: 10,
                children: [
                    {
                        id: 61001,
                        label: 'Organizasyon Şeması',
                        slug: '/corporate-management/settings/organization-chart',
                    },
                    {
                        id: 61002,
                        label: 'Yetki Matrisi',
                        slug: '/corporate-management/settings/authorization-matrix',
                    },
                    {
                        id: 61003,
                        label: 'Onay Mekanizmaları',
                        slug: '/corporate-management/settings/approval-mechanisms',
                    },
                    {
                        id: 61004,
                        label: 'Bildirim Ayarları',
                        slug: '/corporate-management/settings/notifications',
                    },
                    {
                        id: 61005,
                        label: 'E-imza Entegrasyonu',
                        slug: '/corporate-management/settings/e-signature-integration',
                    },
                    {
                        id: 61006,
                        label: 'EBYS Entegrasyonu',
                        slug: '/corporate-management/settings/ebys-integration',
                    },
                    {
                        id: 61007,
                        label: 'Mevzuat Veritabanı',
                        slug: '/corporate-management/settings/legislation-database',
                    },
                    {
                        id: 61008,
                        label: 'Sistem Parametreleri',
                        slug: '/corporate-management/settings/system-parameters',
                    }
                ]
            }
        ]
    },
    {
        id: 7,
        label: 'CBS Modülü',
        slug: '/illegal-buildings',
        order: 6,
        isModule: true,
    },
    {
        id: 8,
        label: 'Akıllı Şehir Modülü',
        slug: '/smart-city',
        order: 7,
        isModule: true,
    },
    {
        id: 9,
        label: 'E-Belediye Modülü',
        slug: '/e-belediye',
        order: 8,
        isModule: true,
    },
    {
        id: 10,
        label: 'Afet Yönetim Modülü',
        slug: '/disaster-management',
        order: 4,
        isModule: true,
    }
];