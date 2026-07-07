require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
const Content = require('../models/Content');

const products = [
  {
    name: {
      en: 'Raw Argan Kernels - 1kg',
      ar: 'حبات الأرگان الخام - 1 كجم'
    },
    slug: 'raw-argan-kernels-1kg',
    description: {
      en: 'Premium raw Argan kernels directly from our family farm in Agadir. Hand-cracked by local Berber women using traditional methods. Perfect for DIY oil pressing or direct consumption (lightly roasted). Rich in vitamin E, essential fatty acids, and antioxidants.',
      ar: 'حبات أرگان خام عالية الجودة مباشرة من مزرعة عائلتنا في أكادير. تم تكسيرها يدويًا من قبل نساء أمازيغيات محليات باستخدام الطرق التقليدية. مثالية لعصر الزيت في المنزل أو للاستهلاك المباشر (محمرة قليلاً). غنية بفيتامين E والأحماض الدهنية الأساسية ومضادات الأكسدة.'
    },
    category: 'raw-kernels',
    price: 250,
    comparePrice: 300,
    images: ['https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=800'],
    unit: 'kg',
    weight: '1kg',
    stock: 200,
    isOrganic: true,
    isBestSeller: true,
    originStory: {
      en: 'Harvested from our family grove in the Souss region, each kernel is hand-cracked by women cooperatives ensuring fair wages and traditional quality.',
      ar: 'محصودة من بستان عائلتنا في منطقة سوس، كل حبة يتم تكسيرها يدويًا من قبل تعاونيات نسائية لضمان أجور عادلة وجودة تقليدية.'
    },
    benefits: [
      { en: 'Cold-press your own pure argan oil', ar: 'اعصر زيت الأرگان النقي بنفسك' },
      { en: 'Rich in Vitamin E and antioxidants', ar: 'غني بفيتامين E ومضادات الأكسدة' },
      { en: 'Supports local Berber women cooperatives', ar: 'دعم التعاونيات النسائية الأمازيغية المحلية' }
    ]
  },
  {
    name: {
      en: 'Raw Argan Kernels - 500g',
      ar: 'حبات الأرگان الخام - 500 جم'
    },
    slug: 'raw-argan-kernels-500g',
    description: {
      en: 'Small batch of hand-cracked Argan kernels. Perfect for personal use or as a gift. Same premium quality from our family farm.',
      ar: 'كمية صغيرة من حبات الأرگان المكسورة يدويًا. مثالية للاستخدام الشخصي أو كهدية. نفس الجودة الممتازة من مزرعة عائلتنا.'
    },
    category: 'raw-kernels',
    price: 140,
    comparePrice: 170,
    images: ['https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=800'],
    unit: 'g',
    weight: '500g',
    stock: 300,
    isOrganic: true,
    isBestSeller: false,
    originStory: {
      en: 'From our family farm to your table. Each batch is traceable to our grove in Agadir.',
      ar: 'من مزرعة عائلتنا إلى مائدتك. كل دفعة يمكن تتبعها إلى بستاننا في أكادير.'
    },
    benefits: [
      { en: 'Perfect gift size', ar: 'حجم هدية مثالي' },
      { en: 'Ideal for personal use', ar: 'مثالي للاستخدام الشخصي' }
    ]
  },
  {
    name: {
      en: 'Raw Argan Kernels - 5kg (Best Value)',
      ar: 'حبات الأرگان الخام - 5 كجم (أفضل قيمة)'
    },
    slug: 'raw-argan-kernels-5kg',
    description: {
      en: 'Bulk pack of premium raw Argan kernels. Best value for regular DIY oil makers. Includes a traditional Amazigh storage pouch.',
      ar: 'عبوة كبيرة من حبات الأرگان الخام عالية الجودة. أفضل قيمة لمحبي عصر الزيت في المنزل. تشمل كيس تخزين أمازيغي تقليدي.'
    },
    category: 'raw-kernels',
    price: 1000,
    comparePrice: 1200,
    images: ['https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=800'],
    unit: 'kg',
    weight: '5kg',
    stock: 50,
    isOrganic: true,
    isBestSeller: true,
    originStory: {
      en: 'Our family harvest special bulk batch. Perfect for families and small businesses.',
      ar: 'دفعة خاصة بالجملة من حصاد عائلتنا. مثالية للعائلات والشركات الصغيرة.'
    },
    benefits: [
      { en: 'Best value for money', ar: 'أفضل قيمة مقابل المال' },
      { en: 'Includes traditional storage pouch', ar: 'يشمل كيس تخزين تقليدي' },
      { en: 'Perfect for small businesses', ar: 'مثالي للشركات الصغيرة' }
    ]
  },
  {
    name: {
      en: 'Pure Cosmetic Argan Oil - 100ml',
      ar: 'زيت الأرگان التجميلي النقي - 100 مل'
    },
    slug: 'pure-cosmetic-argan-oil-100ml',
    description: {
      en: 'Cold-pressed, 100% pure organic Argan oil for face, hair, and body. Rich in vitamin E and essential fatty acids. Deeply moisturizing, anti-aging, and non-comedogenic. Packaged in a UV-protected glass bottle with traditional design.',
      ar: 'زيت أرگان عضوي نقي 100٪ معصور على البارد للوجه والشعر والجسم. غني بفيتامين E والأحماض الدهنية الأساسية. مرطب بعمق، مضاد للشيخوخة، لا يسد المسام. معبأ في زجاجة زجاجية محمية من الأشعة فوق البنفسجية بتصميم تقليدي.'
    },
    category: 'cosmetic-oil',
    price: 320,
    comparePrice: 380,
    images: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800'],
    unit: 'ml',
    weight: '100ml',
    stock: 150,
    isOrganic: true,
    isBestSeller: true,
    originStory: {
      en: 'Cold-pressed by women cooperatives in the Argan Biosphere Reserve. Each bottle supports local families.',
      ar: 'معصور على البارد من قبل تعاونيات نسائية في محمية الأرگان الحيوية. كل زجاجة تدعم العائلات المحلية.'
    },
    benefits: [
      { en: 'Deeply moisturizes skin without greasiness', ar: 'يرطب البشرة بعمق بدون دهنية' },
      { en: 'Reduces fine lines and wrinkles', ar: 'يقلل الخطوط الدقيقة والتجاعيد' },
      { en: 'Nourishes hair and reduces frizz', ar: 'يغذي الشعر ويقلل التجعد' },
      { en: 'Suitable for all skin types', ar: 'مناسب لجميع أنواع البشرة' }
    ],
    howToUse: {
      en: 'Apply 2-3 drops to damp skin after shower. For hair, warm a few drops in palms and apply to ends.',
      ar: 'ضع 2-3 قطرات على البشرة الرطبة بعد الاستحمام. للشعر، دفء بضع قطرات في راحة اليد وضعها على الأطراف.'
    }
  },
  {
    name: {
      en: 'Culinary Argan Oil - 250ml',
      ar: 'زيت الأرگان الغذائي - 250 مل'
    },
    slug: 'culinary-argan-oil-250ml',
    description: {
      en: 'Premium toasted Argan oil for cooking. Made from lightly roasted kernels giving it a distinctive nutty flavor. Perfect for salads, couscous, tagines, and dipping bread. A staple of Moroccan cuisine.',
      ar: 'زيت أرگان محمص فاخر للطهي. مصنوع من حبات محمصة خفيفاً مما يمنحه نكهة جوزية مميزة. مثالي للسلطات والكسكس والطواجن وغمس الخبز. عنصر أساسي في المطبخ المغربي.'
    },
    category: 'culinary-oil',
    price: 280,
    comparePrice: 330,
    images: ['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800'],
    unit: 'ml',
    weight: '250ml',
    stock: 120,
    isOrganic: true,
    isBestSeller: true,
    originStory: {
      en: 'Made using traditional Berber methods. The kernels are lightly roasted before cold-pressing to extract the rich, nutty flavor prized in Moroccan cuisine.',
      ar: 'مصنوع باستخدام الطرق الأمازيغية التقليدية. يتم تحميص الحبات قليلاً قبل العصر على البارد لاستخراج النكهة الجوزية الغنية المرغوبة في المطبخ المغربي.'
    },
    benefits: [
      { en: 'Rich, nutty flavor enhances any dish', ar: 'نكهة جوزية غنية تعزز أي طبق' },
      { en: 'High smoke point suitable for cooking', ar: 'نقطة دخان عالية مناسبة للطهي' },
      { en: 'Heart-healthy monounsaturated fats', ar: 'دهون أحادية غير مشبعة مفيدة للقلب' }
    ],
    howToUse: {
      en: 'Drizzle over salads, couscous, or use for dipping bread. Store in a cool, dark place.',
      ar: 'رش على السلطات والكسكس أو استخدمه لغمس الخبز. يحفظ في مكان بارد ومظلم.'
    }
  },
  {
    name: {
      en: 'Traditional Amlou - 250g',
      ar: 'أملو تقليدي - 250 جم'
    },
    slug: 'traditional-amlou-250g',
    description: {
      en: 'Traditional Moroccan spread made from pure Argan oil, crushed almonds, and local honey. A beloved breakfast staple in southern Morocco. Nutritious, energy-rich, and absolutely delicious. Spread on bread or crepes for an authentic taste of the Souss region.',
      ar: 'مزيج مغربي تقليدي مصنوع من زيت الأرگان النقي واللوز المطحون والعسل المحلي. وجبة إفطار محبوبة في جنوب المغرب. مغذية وغنية بالطاقة ولذيذة للغاية. يدهن على الخبز أو البان كيك للحصول على طعم أصيل من منطقة سوس.'
    },
    category: 'amlou',
    price: 180,
    comparePrice: 210,
    images: ['https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800'],
    unit: 'g',
    weight: '250g',
    stock: 100,
    isOrganic: true,
    isBestSeller: true,
    originStory: {
      en: 'Our grandmother\'s recipe passed down through generations. Made in small batches using almonds from the Souss valley and honey from the Anti-Atlas mountains.',
      ar: 'وصفة جدتنا المتوارثة عبر الأجيال. تصنع بكميات صغيرة باستخدام لوز وادي سوس والعسل من جبال الأطلس الصغير.'
    },
    benefits: [
      { en: 'Natural energy boost', ar: 'تعزيز طبيعي للطاقة' },
      { en: 'Rich in healthy fats and protein', ar: 'غني بالدهون الصحية والبروتين' },
      { en: 'Perfect for breakfast or snacks', ar: 'مثالي للإفطار أو الوجبات الخفيفة' },
      { en: 'No preservatives or additives', ar: 'بدون مواد حافظة أو إضافات' }
    ],
    howToUse: {
      en: 'Spread on bread, crepes, or pancakes. Can also be used as a dip for fruits.',
      ar: 'يُدهن على الخبز أو البان كيك أو الكريب. يمكن استخدامه أيضًا كغموس للفواكه.'
    }
  },
  {
    name: {
      en: 'Premium Amlou Gift Box - 500g',
      ar: 'علبة هدايا أملو فاخرة - 500 جم'
    },
    slug: 'premium-amlou-gift-box-500g',
    description: {
      en: 'Our finest Amlou in an elegant gift box with traditional Moroccan design. Includes two 250g jars of Amlou, a small bottle of cosmetic Argan oil (30ml), and a wooden spreader. Perfect gift for food lovers.',
      ar: 'أفضل أملو لدينا في علبة هدايا أنيقة بتصميم مغربي تقليدي. تشمل برطمانين من أملو (250 جم لكل منهما)، زجاجة صغيرة من زيت الأرگان التجميلي (30 مل)، وملعقة خشبية. هدية مثالية لعشاق الطعام.'
    },
    category: 'amlou',
    price: 450,
    comparePrice: 520,
    images: ['https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800'],
    unit: 'g',
    weight: '500g',
    stock: 40,
    isOrganic: true,
    isBestSeller: false,
    originStory: {
      en: 'Our special gift edition, packaged with care by the women of our cooperative.',
      ar: 'إصدار الهدايا الخاص لدينا، معبأ بعناية من قبل نساء تعاونيتنا.'
    },
    benefits: [
      { en: 'Beautiful gift presentation', ar: 'عرض هدايا جميل' },
      { en: 'Includes bonus cosmetic oil sample', ar: 'يشمل عينة زيت تجميلي مجانية' },
      { en: 'Traditional Moroccan craft packaging', ar: 'تغليف حرفي مغربي تقليدي' }
    ]
  },
  {
    name: {
      en: 'Pure Cosmetic Argan Oil - 50ml (Travel Size)',
      ar: 'زيت الأرگان التجميلي النقي - 50 مل (حجم السفر)'
    },
    slug: 'pure-cosmetic-argan-oil-50ml',
    description: {
      en: 'Travel-friendly size of our 100% pure organic Argan oil. TSA-approved size. Same premium quality in a convenient small bottle. Perfect for trips or trying our oil for the first time.',
      ar: 'حجم مناسب للسفر من زيت الأرگان العضوي النقي 100٪. حجم معتمد للطيران. نفس الجودة الممتازة في زجاجة صغيرة مريحة. مثالي للرحلات أو لتجربة زيتنا لأول مرة.'
    },
    category: 'cosmetic-oil',
    price: 180,
    comparePrice: 220,
    images: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800'],
    unit: 'ml',
    weight: '50ml',
    stock: 200,
    isOrganic: true,
    isBestSeller: false,
    originStory: {
      en: 'Same pure oil from our family farm, in a convenient travel size.',
      ar: 'نفس الزيت النقي من مزرعة عائلتنا، بحجم مناسب للسفر.'
    },
    benefits: [
      { en: 'Travel-friendly size', ar: 'حجم مناسب للسفر' },
      { en: 'Perfect for first-time users', ar: 'مثالي للمستخدمين الجدد' },
      { en: 'Same premium quality', ar: 'نفس الجودة الممتازة' }
    ],
    howToUse: {
      en: 'Apply 2-3 drops to face after cleansing, or massage into hair ends.',
      ar: 'ضع 2-3 قطرات على الوجه بعد التنظيف، أو دلكها على أطراف الشعر.'
    }
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`${products.length} products seeded`);

    await Content.deleteMany({});
    const defaultContent = [
      { section: 'store', key: 'name', value: { en: 'Argana Heritage', ar: 'أرگانا هيريتيج' } },
      { section: 'store', key: 'tagline', value: { en: 'Premium Argan Products from Morocco', ar: 'منتجات أرگان فاخرة من المغرب' } },
      { section: 'store', key: 'description', value: { en: 'Family-owned business from Agadir, Morocco. Specializing in premium Argan products.', ar: 'مشروع عائلي من أكادير، المغرب. متخصص في منتجات الأرگان الفاخرة.' } },
      { section: 'hero', key: 'title', value: { en: 'Pure Argan, From Our Family to Yours', ar: 'أرگان نقي، من عائلتنا إلى عائلتك' } },
      { section: 'hero', key: 'subtitle', value: { en: 'Handcrafted by Berber women in the foothills of the Anti-Atlas mountains, Agadir, Morocco.', ar: 'مصنوع يدويًا على يد نساء أمازيغيات في سفوح جبال الأطلس الصغير، أكادير، المغرب.' } },
      { section: 'about', key: 'paragraph1', value: { en: 'Argana Heritage was born from a simple belief: the best Argan oil comes from the land it has grown on for centuries. Our family has lived in the Souss region of Morocco for over ten generations, cultivating and harvesting Argan trees the traditional way.', ar: 'ولدت أرگانا هيريتيج من اعتقاد بسيط: أفضل زيت أرگان يأتي من الأرض التي نما عليها لقرون. عاشت عائلتنا في منطقة سوس بالمغرب لأكثر من عشرة أجيال، تزرع وتحصد أشجار الأرگان بالطريقة التقليدية.' } },
      { section: 'about', key: 'paragraph2', value: { en: 'The Argan tree (Argania spinosa) is a relic of the Tertiary age, once covering North Africa. Today, it thrives almost exclusively in southwestern Morocco.', ar: 'شجرة الأرگان (Argania spinosa) هي من آثار العصر الثالث، كانت تغطي شمال أفريقيا. اليوم، تزدهر بشكل حصري تقريبًا في جنوب غرب المغرب.' } },
      { section: 'about', key: 'paragraph3', value: { en: 'What sets us apart is our commitment to the Berber women who are the soul of Argan production. Every kernel in our products is hand-cracked by skilled women using traditional stones.', ar: 'ما يميزنا هو التزامنا بالنساء الأمازيغيات اللواتي هُن روح إنتاج الأرگان. كل حبة في منتجاتنا يتم تكسيرها يدويًا على يد نساء ماهرات باستخدام الحجارة التقليدية.' } },
      { section: 'about', key: 'paragraph4', value: { en: 'From our family to yours, we invite you to taste, feel, and experience the authenticity of Morocco.', ar: 'من عائلتنا إلى عائلتك، ندعوك لتتذوق وتشعر وتختبر أصالة المغرب.' } },
      { section: 'team', key: 'members', value: { en: [
        { name: 'Fatima El Amrani', role: 'Founder & Matriarch', emoji: '👩🏽' },
        { name: 'Youssef El Amrani', role: 'Production Manager', emoji: '👨🏽' },
        { name: 'Aicha El Amrani', role: 'Quality Control & Export', emoji: '👩🏽' }
      ], ar: [
        { name: 'فاطمة العلمراني', role: 'المؤسسة والأم', emoji: '👩🏽' },
        { name: 'يوسف العلمراني', role: 'مدير الإنتاج', emoji: '👨🏽' },
        { name: 'عائشة العلمراني', role: 'مراقبة الجودة والتصدير', emoji: '👩🏽' }
      ] } },
      { section: 'footer', key: 'tagline', value: { en: 'Premium Argan products from our family farm in Agadir, Morocco. Authentic, organic, and traditionally crafted.', ar: 'منتجات أرگان فاخرة من مزرعة عائلتنا في أكادير، المغرب. أصيلة، عضوية، ومصنوعة تقليديًا.' } },
      { section: 'footer', key: 'email', value: { en: 'hello@arganaheritage.com', ar: 'hello@arganaheritage.com' } },
      { section: 'footer', key: 'phone', value: { en: '+212 6XX-XXXXXX', ar: '+212 6XX-XXXXXX' } },
      { section: 'footer', key: 'address', value: { en: 'Agadir, Souss-Massa, Morocco', ar: 'أكادير، سوس-ماسة، المغرب' } },
      { section: 'footer', key: 'social', value: { en: { instagram: '#', facebook: '#', youtube: '#', tiktok: '#' }, ar: { instagram: '#', facebook: '#', youtube: '#', tiktok: '#' } } },
      { section: 'contact', key: 'address', value: { en: 'Agadir 80000, Souss-Massa, Morocco', ar: 'أكادير 80000، سوس-ماسة، المغرب' } },
      { section: 'contact', key: 'phone', value: { en: '+212 6XX-XXXXXX', ar: '+212 6XX-XXXXXX' } },
      { section: 'contact', key: 'email', value: { en: 'hello@arganaheritage.com', ar: 'hello@arganaheritage.com' } },
      { section: 'contact', key: 'whatsapp', value: { en: '2126XXXXXXXXX', ar: '2126XXXXXXXXX' } },
      { section: 'trust', key: 'badges', value: { en: [
        { title: '100% Organic', description: 'Certified organic, grown without pesticides or chemicals', icon: 'leaf' },
        { title: 'Family Produced', description: 'Directly from our family grove in Agadir', icon: 'tree' },
        { title: 'Women Made', description: 'Supporting local Berber women cooperatives', icon: 'venus' },
        { title: 'Fully Traceable', description: 'Every product traceable back to our farm', icon: 'recycle' },
        { title: 'Traditional Methods', description: 'Hand-cracked and cold-pressed using Berber traditions', icon: 'star' }
      ], ar: [
        { title: 'عضوي 100٪', description: 'معتمد كعضوي، مزروع بدون مبيدات أو مواد كيميائية', icon: 'leaf' },
        { title: 'إنتاج عائلي', description: 'مباشرة من بستان عائلتنا في أكادير', icon: 'tree' },
        { title: 'صناعة نسائية', description: 'دعم التعاونيات النسائية الأمازيغية المحلية', icon: 'venus' },
        { title: 'قابل للتتبع بالكامل', description: 'كل منتج يمكن تتبعه إلى مزرعتنا', icon: 'recycle' },
        { title: 'طرق تقليدية', description: 'مكسور ومعصور يدويًا باستخدام التقاليد الأمازيغية', icon: 'star' }
      ] } }
    ];
    await Content.insertMany(defaultContent);
    console.log(`${defaultContent.length} content entries seeded`);

    const adminExists = await User.findOne({ email: 'admin@arganaheritage.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@arganaheritage.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('Admin user created (admin@arganaheritage.com / admin123)');
    }

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDB();
