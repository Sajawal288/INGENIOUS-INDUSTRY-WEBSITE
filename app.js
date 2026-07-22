/* ==========================================================================
   PRODUCT DATABASE
   ========================================================================== */
const PRODUCTS = [
    {
        id: "ts-boxy",
        name: "Ingenious Boxy Fit Tee",
        category: "t-shirts",
        attributes: ["boxy fit"],
        description: "Heavy-weight 260GSM boxy fit t-shirt. Features dropped shoulders, a tight crew neck rib, and a cropped body length for the ultimate modern streetwear drape.",
        image: "assets/products/ts-boxy-1.jpeg",
        images: [
            "assets/products/ts-boxy-1.jpeg",
            "assets/products/ts-boxy-2.jpeg",
            "assets/products/ts-boxy-3.jpeg"
        ],
        specs: { fabric: "100% Carded Cotton", weight: "260 GSM", fit: "Boxy / Cropped", wash: "Pre-shrunk Silken Wash" }
    },
    {
        id: "ts-regular",
        name: "Classic Regular Fit Tee",
        category: "t-shirts",
        attributes: ["regular fit"],
        description: "Everyday luxury regular fit tee. Crafted from combed ring-spun cotton for an ultra-soft feel, featuring a standard silhouette that layers perfectly.",
        image: "assets/products/ts-regular-1.jpg",
        images: [
            "assets/products/ts-regular-1.jpg",
            "assets/products/ts-regular-2.jpg",
            "assets/products/ts-regular-3.jpg"
        ],
        specs: { fabric: "100% Combed Cotton", weight: "180 GSM", fit: "Regular Fit", wash: "Enzyme Softener Wash" }
    },
    {
        id: "ts-washed",
        name: "Vintage Washed Look Tee",
        category: "t-shirts",
        attributes: ["boxy fit", "washed looked"],
        description: "Pigment-dyed streetwear t-shirt with a worn-in washed look. The unique dye process ensures a vintage fade effect on the seams and a soft, broken-in texture.",
        image: "assets/products/ts-washed-1.jpeg",
        images: [
            "assets/products/ts-washed-1.jpeg",
            "assets/products/ts-washed-2.jpeg",
            "assets/products/ts-washed-3.jpeg"
        ],
        specs: { fabric: "100% Ringspun Cotton", weight: "240 GSM", fit: "Oversized Boxy", wash: "Mineral Acid Wash" }
    },
    {
        id: "ts-raw",
        name: "Edge Cut Raw Hemed Tee",
        category: "t-shirts",
        attributes: ["boxy fit", "raw hemed"],
        description: "High-end raw-hemmed t-shirt. The bottom hem is left unfinished to roll naturally after wash, giving an organic, distressed street aesthetic.",
        image: "assets/products/ts-raw-1.jpeg",
        images: [
            "assets/products/ts-raw-1.jpeg",
            "assets/products/ts-raw-2.jpeg",
            "assets/products/ts-raw-3.jpeg"
        ],
        specs: { fabric: "100% Organic Cotton", weight: "220 GSM", fit: "Relaxed Boxy", wash: "Carbon Neutral Finish" }
    },
    {
        id: "ts-allover",
        name: "Allover Print Street Tee",
        category: "t-shirts",
        attributes: ["allover print tshirts"],
        description: "Bold streetwear tee featuring a custom allover screenprint. Designed with non-cracking premium ink that integrates seamlessly with the fabric fibers.",
        image: "assets/products/ts-allover-1.jpeg",
        images: [
            "assets/products/ts-allover-1.jpeg",
            "assets/products/ts-allover-2.jpeg",
            "assets/products/ts-allover-3.jpeg"
        ],
        specs: { fabric: "100% Premium Cotton", weight: "200 GSM", fit: "Relaxed Fit", wash: "Standard Silicone Wash" }
    },
    {
        id: "ts-double",
        name: "Double Layer Layered Shirt",
        category: "t-shirts",
        attributes: ["regular fit", "double layer shirts"],
        description: "Layered double sleeve t-shirt. Features a built-in long sleeve contrast lining under a heavy-weight short sleeve tee, creating a classic 90s grunge streetwear vibe.",
        image: "assets/products/ts-double-1.jpeg",
        images: [
            "assets/products/ts-double-1.jpeg",
            "assets/products/ts-double-2.jpeg",
            "assets/products/ts-double-3.jpeg"
        ],
        specs: { fabric: "Double-knit Cotton Jersey", weight: "320 GSM Combined", fit: "Relaxed Silhouette", wash: "Soft Touch Wash" }
    },
    {
        id: "hd-oversized",
        name: "Oversized Heavy Hoodie",
        category: "hoodies",
        attributes: ["oversized"],
        description: "Ultra-heavyweight 450GSM oversized hoodie. Designed with a double-lined hood, no drawstrings for a clean look, kangaroo pocket, and drop-shoulder silhouette.",
        image: "assets/products/hd-oversized-1.jpg",
        images: [
            "assets/products/hd-oversized-1.jpg",
            "assets/products/hd-oversized-2.jpg",
            "assets/products/hd-oversized-3.jpg"
        ],
        specs: { fabric: "80% Cotton / 20% Polyester Fleece", weight: "450 GSM", fit: "Oversized Drop-Shoulder", wash: "Pigment Overdyed" }
    },
    {
        id: "hd-boxy",
        name: "Boxy Fit Pullover Hoodie",
        category: "hoodies",
        attributes: ["boxyfit"],
        description: "Streetwear essential boxy fit hoodie. Ribbed cuffs and hem are tailored tight to crop at the waistband, creating the highly desired oversized-yet-short fit.",
        image: "assets/products/hd-boxy-1.jpg",
        images: [
            "assets/products/hd-boxy-1.jpg",
            "assets/products/hd-boxy-2.jpg",
            "assets/products/hd-boxy-3.jpg"
        ],
        specs: { fabric: "100% French Terry Cotton", weight: "380 GSM", fit: "Boxy / Cropped", wash: "Vintage Wash" }
    },
    {
        id: "hd-boxy-fit",
        name: "Boxy Fit Pullover Hoodie",
        category: "hoodies",
        attributes: ["boxyfit"],
        description: "Streetwear essential boxy fit hoodie. Ribbed cuffs and hem are tailored tight to crop at the waistband, creating the highly desired oversized-yet-short fit.",
        image: "assets/products/hd-boxy-fit-1.jpg",
        images: [
            "assets/products/hd-boxy-fit-1.jpg",
            "assets/products/hd-boxy-fit-2.jpg",
            "assets/products/hd-boxy-fit-3.jpg"
        ],
        specs: { fabric: "100% French Terry Cotton", weight: "380 GSM", fit: "Boxy / Cropped", wash: "Vintage Wash" }
    },
     {
        id: "hd-boxy-fits",
        name: "Boxy Fit Pullover Hoodie",
        category: "hoodies",
        attributes: ["boxyfit"],
        description: "Streetwear essential boxy fit hoodie. Ribbed cuffs and hem are tailored tight to crop at the waistband, creating the highly desired oversized-yet-short fit.",
        image: "assets/products/hd-boxy-fits-1.jpg",
        images: [
            "assets/products/hd-boxy-fits-1.jpg",
            "assets/products/hd-boxy-fits-2.jpg",
            "assets/products/hd-boxy-fits-3.jpg"
        ],
        specs: { fabric: "100% French Terry Cotton", weight: "380 GSM", fit: "Boxy / Cropped", wash: "Vintage Wash" }
    },
    {
        id: "hd-regular",
        name: "Regular Fit Hoodie",
        category: "hoodies",
        attributes: ["regular fit"],
        description: "Classic streetwear hoodie. Fitted style with metal-tipped drawstrings, ribbed panels, and fleece interior lining for premium warmth and comfort.",
        image: "assets/products/hd-regular-1.jpeg",
        images: [
            "assets/products/hd-regular-1.jpeg",
            "assets/products/hd-regular-2.jpeg",
            "assets/products/hd-regular-3.jpeg"
        ],
        specs: { fabric: "70% Cotton / 30% Polyester Mix", weight: "320 GSM", fit: "Regular Fit", wash: "Standard Wash" }
    },
    {
        id: "hd-raw",
        name: "Raw Hemed Hoodie",
        category: "hoodies",
        attributes: ["raw hemed"],
        description: "Distressed raw-edge cropped hoodie. Unfinished bottom hem gives a rugged street appearance, paired with high-quality French terry fabric.",
        image: "assets/products/hd-raw-1.jpg",
        images: [
            "assets/products/hd-raw-1.jpg",
            "assets/products/hd-raw-2.jpg",
            "assets/products/hd-raw-3.jpg"
        ],
        specs: { fabric: "100% Ringspun Cotton", weight: "360 GSM", fit: "Cropped Boxy", wash: "Enzyme Soft Wash" }
    },
    {
        id: "hd-distressed",
        name: "Chenille Distressed Patchwork Hoodie",
        category: "hoodies",
        attributes: ["boxyfit", "hoodie with distressed patches"],
        description: "Limited edition distressed streetwear hoodie. Decorated with raw edge canvas patches, hand-fraid details, and localized grinding on the hood and pocket edges.",
        image: "assets/products/hd-distressed-1.jpeg",
        images: [
            "assets/products/hd-distressed-1.jpeg",
            "assets/products/hd-distressed-2.jpeg",
            "assets/products/hd-distressed-3.jpeg"
        ],
        specs: { fabric: "100% Heavy French Terry", weight: "420 GSM", fit: "Boxy Relaxed", wash: "Vintage Stonewash" }
    },
    {
        id: "hd-allover",
        name: "Allover Print Graphic Hoodie",
        category: "hoodies",
        attributes: ["allover printed"],
        description: "Full sublimated and screenprinted graphic hoodie. Eye-catching streetwear graphics printed across the front, back, sleeves, and hood.",
        image: "assets/products/hd-allover-1.jpeg",
        images: [
            "assets/products/hd-allover-1.jpeg",
            "assets/products/hd-allover-2.jpeg",
            "assets/products/hd-allover-3.jpeg"
        ],
        specs: { fabric: "80% Cotton / 20% Poly Fleece", weight: "380 GSM", fit: "Oversized", wash: "Softener Treatment" }
    },
    {
        id: "hd-allovers",
        name: "Allover Print Graphic Hoodie",
        category: "hoodies",
        attributes: ["allover printed"],
        description: "Full sublimated and screenprinted graphic hoodie. Eye-catching streetwear graphics printed across the front, back, sleeves, and hood.",
        image: "assets/products/hd-allovers-1.jpg",
        images: [
            "assets/products/hd-allovers-1.jpg",
            "assets/products/hd-allovers-2.jpg",
            "assets/products/hd-allovers-3.jpg"
        ],
        specs: { fabric: "80% Cotton / 20% Poly Fleece", weight: "380 GSM", fit: "Oversized", wash: "Softener Treatment" }
    },
    {
        id: "hd-doublecap",
        name: "Double Cap Layered Hoodie",
        category: "hoodies",
        attributes: ["double cap hoodie"],
        description: "Innovative double-layered hood hoodie. Features two contrasting hoods layered together for a unique bulked collar look, with heavy-weight fabric panels.",
        image: "assets/products/hd-doublecap-1.jpeg",
        images: [
            "assets/products/hd-doublecap-1.jpeg",
            "assets/products/hd-doublecap-2.jpeg",
            "assets/products/hd-doublecap-3.jpeg"
        ],
        specs: { fabric: "100% Organic Cotton Fleece", weight: "400 GSM", fit: "Relaxed Fit", wash: "Vintage Silken Finish" }
    },
    {
        id: "sh-baggy",
        name: "Baggy Fit Mesh Shorts",
        category: "shorts",
        attributes: ["baggy shorts"],
        description: "Oversized baggy basketball mesh shorts. Features a double-layer heavy polyester mesh, elongated drawstrings, and contrast knit rib waistband.",
        image: "assets/products/sh-baggy-1.jpeg",
        images: [
            "assets/products/sh-baggy-1.jpeg",
            "assets/products/sh-baggy-2.jpeg",
            "assets/products/sh-baggy-3.jpeg"
        ],
        specs: { fabric: "100% Heavyweight Polyester Mesh", weight: "240 GSM", fit: "Baggy / Above Knee", wash: "Cool-Dry Finish" }
    },
     {
        id: "sh-denimes",
        name: "Denim Shorts",
        category: "shorts",
        attributes: ["denim shorts"],
        description: "Raw indigo denim carpenter shorts. Features utilitarian details including hammer loop, tool pockets, triple needle contrast stitching, and baggy fit.",
        image: "assets/products/sh-denimes-1.jpeg",
        images: [
            "assets/products/sh-denimes-1.jpeg",
            "assets/products/sh-denimes-2.jpeg",
            "assets/products/sh-denimes-3.jpeg"
        ],
        specs: { fabric: "100% Heavyweight Polyester Mesh", weight: "240 GSM", fit: "Baggy / Above Knee", wash: "Cool-Dry Finish" }
    },
       {
        id: "shorts-denim-1",
        name: "Denim Shorts",
        category: "shorts",
        attributes: ["denim shorts"],
        description: "Raw indigo denim carpenter shorts. Features utilitarian details including hammer loop, tool pockets, triple needle contrast stitching, and baggy fit.",
        image: "assets/products/shorts-denim-1.jpeg",
        images: [
            "assets/products/shorts-denim-1.jpeg",
            "assets/products/shorts-denim-2.jpeg",
            "assets/products/shorts-denim-3.jpeg"
        ],
        specs: { fabric: "100% Heavyweight Polyester Mesh", weight: "240 GSM", fit: "Baggy / Above Knee", wash: "Cool-Dry Finish" }
    },
       {
        id: "shorts-denims",
        name: "Denim Shorts",
        category: "shorts",
        attributes: ["denim shorts"],
        description: "Raw indigo denim carpenter shorts. Features utilitarian details including hammer loop, tool pockets, triple needle contrast stitching, and baggy fit.",
        image: "assets/products/shorts-denims-1.jpeg",
        images: [
            "assets/products/shorts-denims-1.jpeg",
            "assets/products/shorts-denims-2.jpeg",
            "assets/products/shorts-denims-3.jpeg"
        ],
        specs: { fabric: "100% Heavyweight Polyester Mesh", weight: "240 GSM", fit: "Baggy / Above Knee", wash: "Cool-Dry Finish" }
    },
        {
        id: "shorts-denims-2",
        name: "Denim Shorts",
        category: "shorts",
        attributes: ["denim shorts"],
        description: "Raw indigo denim carpenter shorts. Features utilitarian details including hammer loop, tool pockets, triple needle contrast stitching, and baggy fit.",
        image: "assets/products/shorts-denimees-1.jpeg",
        images: [
            "assets/products/shorts-denimees-1.jpeg",
            "assets/products/shorts-denimees-2.jpeg",
            "assets/products/shorts-denimees-3.jpeg"
        ],
        specs: { fabric: "100% Heavyweight Polyester Mesh", weight: "240 GSM", fit: "Baggy / Above Knee", wash: "Cool-Dry Finish" }
    },
    {
        id: "sh-fleece",
        name: "Regular Fleece Sweatshorts",
        category: "shorts",
        attributes: ["regular fleece shorts"],
        description: "Comfortable daily fleece shorts. Thick elastic waistband, side zipper pockets, and rear patch pocket. Perfect for casual streetwear looks.",
        image: "assets/products/sh-fleece-1.jpeg",
        images: [
            "assets/products/sh-fleece-1.jpeg",
            "assets/products/sh-fleece-2.jpeg",
            "assets/products/sh-fleece-3.jpeg"
        ],
        specs: { fabric: "80% Cotton / 20% Poly Fleece", weight: "340 GSM", fit: "Regular / In-seam 7\"", wash: "Enzyme Softened" }
    },
    {
        id: "sh-denim",
        name: "Denim Shorts",
        category: "shorts",
        attributes: ["denim shorts"],
        description: "Raw indigo denim carpenter shorts. Features utilitarian details including hammer loop, tool pockets, triple needle contrast stitching, and baggy fit.",
        image: "assets/products/sh-denim-1.jpeg",
        images: [
            "assets/products/sh-denim-1.jpeg",
            "assets/products/sh-denim-2.jpeg",
            "assets/products/sh-denim-3.jpeg"
        ],
        specs: { fabric: "100% Cotton Selvedge Denim", weight: "13.5 oz", fit: "Loose / Baggy", wash: "Raw / Unwashed" }
    },
    {
        id: "sh-camo",
        name: "Camo Print Cargo Shorts",
        category: "shorts",
        attributes: ["cemo print shorts"],
        description: "Heavy-duty cotton twill cargo shorts featuring a custom tactical camo print. Multiple utility pockets with snap closures and a relaxed streetwear fit.",
        image: "assets/products/sh-camo-1.jpeg",
        images: [
            "assets/products/sh-camo-1.jpeg",
            "assets/products/sh-camo-2.jpeg",
            "assets/products/sh-camo-3.jpeg"
        ],
        specs: { fabric: "100% Cotton Ripstop Twill", weight: "280 GSM", fit: "Relaxed Fit", wash: "Stonewashed" }
    },
    {
        id: "sh-rhinestones",
        name: "Rhinestone Graphic Shorts",
        category: "shorts",
        attributes: ["shorts with rhinestones"],
        description: "Fleece shorts featuring a dazzling rhinestone script graphic across the front. Standard-grade hot-fix rhinestones engineered to resist washing.",
        image: "assets/products/sh-rhinestones-1.jpeg",
        images: [
            "assets/products/sh-rhinestones-1.jpeg",
            "assets/products/sh-rhinestones-2.jpeg",
            "assets/products/sh-rhinestones-3.jpeg"
        ],
        specs: { fabric: "80% Cotton / 20% Polyester", weight: "320 GSM", fit: "Regular Fit", wash: "Delicate Wash Coating" }
    },
    {
        id: "sh-threequarter",
        name: "3/4 Baggy Shorts (Long Nikker)",
        category: "shorts",
        attributes: ["3/4 shorts ( long nikker )"],
        description: "Y2K inspired 3/4 length long shorts. Falling well below the knee, these shorts feature adjustable drawstring cuffs and baggy hip silhouette.",
        image: "assets/products/sh-threequarter-1.jpeg",
        images: [
            "assets/products/sh-threequarter-1.jpeg",
            "assets/products/sh-threequarter-2.jpeg",
            "assets/products/sh-threequarter-3.jpeg"
        ],
        specs: { fabric: "Heavy Cotton Canvas", weight: "320 GSM", fit: "3/4 Length Loose", wash: "Garment Dyed" }
    },
    {
        id: "sh-patches",
        name: "Patched Street Sweatshorts",
        category: "shorts",
        attributes: ["shorts with patches"],
        description: "Heavy-weight sweatshorts featuring embroidered felt patches sewn onto the front legs. Distressed raw hem detailing adds to the rugged aesthetic.",
        image: "assets/products/sh-patches-1.jpeg",
        images: [
            "assets/products/sh-patches-1.jpeg",
            "assets/products/sh-patches-2.jpeg",
            "assets/products/sh-patches-3.jpeg"
        ],
        specs: { fabric: "100% French Terry Cotton", weight: "360 GSM", fit: "Relaxed Fit", wash: "Acid Dyed Wash" }
    },
    {
        id: "sh-raw",
        name: "Raw Hem Fleece Shorts",
        category: "shorts",
        attributes: ["raw hemed shorts"],
        description: "Unfinished edge cut fleece shorts. Designed to fray slightly over time for a personalized streetwear look, featuring a comfortable elastic waist.",
        image: "assets/products/sh-raw-1.jpg",
        images: [
            "assets/products/sh-raw-1.jpg",
            "assets/products/sh-raw-2.jpg",
            "assets/products/sh-raw-3.jpg",
            "assets/products/sh-raw-4.jpg",
            "assets/products/sh-raw-5.jpg",
            "assets/products/sh-raw-6.jpg",
        ],
        specs: { fabric: "70% Cotton / 30% Polyester", weight: "300 GSM", fit: "Relaxed / Rolled Hem", wash: "Vintage Wash" }
    },
    {
        id: "tr-vintage",
        name: "Vintage Tracksuit",
        category: "tracksuits",
        attributes: ["Vintage Tracksuits"],
        description: "Luxurious Y2K velour tracksuit set. Includes a slim-fit pull over hoodie and matching flare pants, decorated with custom patches on the front and thigh.",
        image: "assets/products/tr-vintage-1.jpg",
        images: [
            "assets/products/tr-vintage-1.jpg",
            "assets/products/tr-vintage-2.jpg",
            "assets/products/tr-vintage-3.jpg"
        ],
        specs: { fabric: "95% Polyester / 5% Spandex Velour", weight: "280 GSM", fit: "Slim Hoodie / Flare Pant", wash: "Soft Gentle Wash" }
    },
    {
        id: "tr-oversized",
        name: "Oversized Hoodie & Flare Pant Suit",
        category: "tracksuits",
        attributes: ["oversized hoodie with flare pant"],
        description: "Premium heavy-weight fleece tracksuit. Features an oversized drop-shoulder hoodie paired with modern flare sweatpants that stack beautifully over chunky sneakers.",
        image: "assets/products/tr-oversized-1.jpeg",
        images: [
            "assets/products/tr-oversized-1.jpeg",
            "assets/products/tr-oversized-2.jpeg",
            "assets/products/tr-oversized-3.jpeg"
        ],
        specs: { fabric: "100% Cotton Face Fleece", weight: "400 GSM", fit: "Oversized Hoodie / Wide Flare Pant", wash: "Stonewashed Overdye" }
    },
    {
        id: "tr-crophoodie",
        name: "Cropped Hoodie & Flared Pant Set",
        category: "tracksuits",
        attributes: ["crop hoodie with flared pant"],
        description: "Contemporary street silhouette. A cropped raw-hem pullover hoodie combined with high-waisted flared sweatpants with slit side-seams at the ankle.",
        image: "assets/products/tr-crophoodie-1.jpeg",
        images: [
            "assets/products/tr-crophoodie-1.jpeg",
            "assets/products/tr-crophoodie-2.jpeg",
            "assets/products/tr-crophoodie-3.jpeg"
        ],
        specs: { fabric: "80% Cotton / 20% Polyester", weight: "350 GSM", fit: "Cropped Top / High-waist Flare", wash: "Silicone Finish" }
    },
    {
        id: "tr-hoodieshorts",
        name: "Cozy Hoodie & Fleece Shorts Set",
        category: "tracksuits",
        attributes: ["hoodie with shorts"],
        description: "Warm weather loungewear tracksuit. Pairing a matching relaxed fit hoodie and heavy fleece shorts, featuring minimal tonal embroidery.",
        image: "assets/products/tr-hoodieshorts-1.jpeg",
        images: [
            "assets/products/tr-hoodieshorts-1.jpeg",
            "assets/products/tr-hoodieshorts-2.jpeg",
            "assets/products/tr-hoodieshorts-3.jpeg"
        ],
        specs: { fabric: "100% French Terry Cotton", weight: "360 GSM", fit: "Relaxed Top / Above Knee Short", wash: "Vintage Wash" }
    },
    {
        id: "tr-allover",
        name: "Allover Printed Graphic Suite",
        category: "tracksuits",
        attributes: ["allover printed suits"],
        description: "Head-to-toe graphic coordination. Complete matching hoodie and pant tracksuit printed allover with abstract streetwear patterns in premium print quality.",
        image: "assets/products/tr-allover-1.jpeg",
        images: [
            "assets/products/tr-allover-1.jpeg",
            "assets/products/tr-allover-2.jpeg",
            "assets/products/tr-allover-3.jpeg"
        ],
        specs: { fabric: "Polyester-Cotton Blend Fleece", weight: "340 GSM", fit: "Standard Fit", wash: "Anti-pilling Wash" }
    },
    {
        id: "tr-sublimation",
        name: "Sublimated Distressed Tracksuit",
        category: "tracksuits",
        attributes: ["sublimation tracksuits distressed"],
        description: "Avant-garde distressed tracksuit. Features a full sublimation print mimicking heavily acid-washed, torn denim on high-grade performance fleece, with localized grinding.",
        image: "assets/products/tr-sublimation-1.jpeg",
        images: [
            "assets/products/tr-sublimation-1.jpeg",
            "assets/products/tr-sublimation-2.jpeg",
            "assets/products/tr-sublimation-3.jpeg"
        ],
        specs: { fabric: "85% Polyester / 15% Cotton Fleece", weight: "360 GSM", fit: "Oversized / Slouchy", wash: "Vintage Enzyme Wash" }
    },
    {
        id: "tr-stacked",
        name: "Stacked Tracksuit",
        category: "tracksuits",
        attributes: ["Stacked tracksuits distressed"],
        description: "Avant-garde distressed tracksuit. Features a full sublimation print mimicking heavily acid-washed, torn denim on high-grade performance fleece, with localized grinding.",
        image: "assets/products/tr-stacked-1.jpg",
        images: [
            "assets/products/tr-stacked-1.jpg",
            "assets/products/tr-stacked-2.jpg",
            "assets/products/tr-stacked-3.jpg"
        ],
        specs: { fabric: "85% Polyester / 15% Cotton Fleece", weight: "360 GSM", fit: "Oversized / Slouchy", wash: "Vintage Enzyme Wash" }
    },
    {
        id: "sw-boxy",
        name: "Heavy Boxy Crewneck Sweatshirt",
        category: "sweatshirts",
        attributes: ["boxy fit"],
        description: "Heavyweight 400GSM boxy crewneck sweatshirt. Features a wide chest, tight ribbed collar and cuffs, and cropped waistband for the modern street silhouette.",
        image: "assets/products/sw-boxy-1.jpeg",
        images: [
            "assets/products/sw-boxy-1.jpeg",
            "assets/products/sw-boxy-2.jpeg",
            "assets/products/sw-boxy-3.jpeg"
        ],
        specs: { fabric: "100% Organic Cotton Terry", weight: "400 GSM", fit: "Boxy / Cropped", wash: "Garment Preshrunk" }
    },
    {
        id: "sw-regular",
        name: "Premium Regular Fit Sweatshirt",
        category: "sweatshirts",
        attributes: ["regular fit"],
        description: "Clean, classic crewneck sweatshirt. Designed for daily comfort, featuring flatlock stitch seams, ribbed triangle under-collar, and standard silhouette.",
        image: "assets/products/sw-regular-1.jpeg",
        images: [
            "assets/products/sw-regular-1.jpeg",
            "assets/products/sw-regular-2.jpeg",
            "assets/products/sw-regular-3.jpeg"
        ],
        specs: { fabric: "80% Cotton / 20% Polyester", weight: "320 GSM", fit: "Regular Fit", wash: "Standard Wash" }
    },
    {
        id: "sw-washed",
        name: "Acid Washed Look Crewneck",
        category: "sweatshirts",
        attributes: ["washed looked"],
        description: "Vintage stonewashed crewneck sweatshirt. Heavily distressed wash gives a gorgeous textured look with faded charcoal and grey undertones.",
        image: "assets/products/sw-washed-1.jpeg",
        images: [
            "assets/products/sw-washed-1.jpeg",
            "assets/products/sw-washed-2.jpeg",
            "assets/products/sw-washed-3.jpeg"
        ],
        specs: { fabric: "100% Ringspun Cotton", weight: "360 GSM", fit: "Relaxed Fit", wash: "Heavy Acid Stonewash" }
    },
    {
        id: "sw-washeds",
        name: "Acid Washed Look Crewneck",
        category: "sweatshirts",
        attributes: ["washed looked"],
        description: "Vintage stonewashed crewneck sweatshirt. Heavily distressed wash gives a gorgeous textured look with faded charcoal and grey undertones.",
        image: "assets/products/sw-washeds-1.jpg",
        images: [
            "assets/products/sw-washeds-1.jpg",
            "assets/products/sw-washeds-2.jpg"
           
        ],
        specs: { fabric: "100% Ringspun Cotton", weight: "360 GSM", fit: "Relaxed Fit", wash: "Heavy Acid Stonewash" }
    },
      {
        id: "sw-washeds-special",
        name: "Special Edition Crewneck Acid Washed Sweatshirt",
        category: "sweatshirts",
        attributes: ["Special washed looked"],
        description: "Vintage stonewashed crewneck sweatshirt. Heavily distressed wash gives a gorgeous textured look with faded charcoal and grey undertones.",
        image: "assets/products/sw-washeds-special-1.jpg",
        images: [
            "assets/products/sw-washeds-special-1.jpg",
            "assets/products/sw-washeds-special-2.jpg",
            "assets/products/sw-washeds-special-3.jpg"
           
        ],
        specs: { fabric: "100% Ringspun Cotton", weight: "360 GSM", fit: "Relaxed Fit", wash: "Heavy Acid Stonewash" }
    },
    {
        id: "sw-raw",
        name: "Raw Edge French Terry Sweatshirt",
        category: "sweatshirts",
        attributes: ["raw hemed"],
        description: "Relaxed French terry crewneck with clean raw cut neck, cuffs, and hem. Gives a distressed, effortless grunge streetwear look.",
        image: "assets/products/sw-raw-1.jpeg",
        images: [
            "assets/products/sw-raw-1.jpeg",
            "assets/products/sw-raw-2.jpeg",
            "assets/products/sw-raw-3.jpeg"
        ],
        specs: { fabric: "100% French Terry Cotton", weight: "350 GSM", fit: "Relaxed Fit", wash: "Enzyme Soft Wash" }
    },
    {
        id: "sw-allover",
        name: "Allover Print Graphic Sweatshirt",
        category: "sweatshirts",
        attributes: ["allover print tshirts"],
        description: "Sweatshirt featuring an allover graphic print layout. Non-fading sublimation inks printed on premium midweight cotton blend fabric.",
        image: "assets/products/sw-allover-1.jpg",
        images: [
            "assets/products/sw-allover-1.jpg",
            "assets/products/sw-allover-2.jpg",
            "assets/products/sw-allover-3.jpg"
        ],
        specs: { fabric: "70% Cotton / 30% Poly Blend", weight: "330 GSM", fit: "Relaxed Fit", wash: "Soft Touch Finish" }
    },
    {
        id: "sw-double",
        name: "Double Layered Layered Sweatshirt",
        category: "sweatshirts",
        attributes: ["double layer shirts"],
        description: "Unique mock-double layer sweatshirt. Built-in cotton shirt extensions at the collar, hem, and cuffs give the appearance of perfect layered styling without the bulk.",
        image: "assets/products/sw-double-1.jpeg",
        images: [
            "assets/products/sw-double-1.jpeg",
            "assets/products/sw-double-2.jpeg",
            "assets/products/sw-double-3.jpeg"
        ],
        specs: { fabric: "Double-faced Cotton Knit", weight: "380 GSM", fit: "Boxy Layered", wash: "Vintage Wash" }
    },
    {
        id: "jk-varsity",
        name: "Classic Heavy Varsity Jacket",
        category: "jackets",
        attributes: ["varsity jacket"],
        description: "Authentic varsity jacket. Heavy wool body with thick quilted interior lining, ribbed stripe collar and cuffs, and snap button closure with leather pocket trims.",
        image: "assets/products/jk-varsity-1.jpg",
        images: [
            "assets/products/jk-varsity-1.jpg",
            "assets/products/jk-varsity-2.jpg",
            "assets/products/jk-varsity-3.jpg"
        ],
        specs: { fabric: "80% Melange Wool / 20% Nylon Body", weight: "600 GSM Wool", fit: "Relaxed Fit", wash: "Dry Clean Only" }
    },
    {
        id: "jk-varsiti",
        name: "Classic Heavy Varsity Jacket",
        category: "jackets",
        attributes: ["varsity jacket"],
        description: "Authentic varsity jacket. Heavy wool body with thick quilted interior lining, ribbed stripe collar and cuffs, and snap button closure with leather pocket trims.",
        image: "assets/products/jk-varsiti-1.jpg",
        images: [
            "assets/products/jk-varsiti-1.jpg",
            "assets/products/jk-varsiti-2.jpg",
            "assets/products/jk-varsiti-3.jpg",
            "assets/products/jk-varsiti-4.jpeg",
            "assets/products/jk-varsiti-5.jpeg"
        ],
        specs: { fabric: "80% Melange Wool / 20% Nylon Body", weight: "600 GSM Wool", fit: "Relaxed Fit", wash: "Dry Clean Only" }
    },
    {
        id: "jk-cl-varsity",
        name: "Collar Varsity Jacket",
        category: "jackets",
        attributes: ["Collar varsity jacket"],
        description: "Authentic varsity jacket. Heavy wool body with thick quilted interior lining, ribbed stripe collar and cuffs, and snap button closure with leather pocket trims.",
        image: "assets/products/jk-cl-varsity-1.jpg",
        images: [
            "assets/products/jk-cl-varsity-1.jpg",
            "assets/products/jk-cl-varsity-2.jpg"
        ],
        specs: { fabric: "80% Melange Wool / 20% Nylon Body", weight: "600 GSM Wool", fit: "Relaxed Fit", wash: "Dry Clean Only" }
    },
    {
        id: "jk-leather",
        name: "Varsity Jacket with Leather Sleeves",
        category: "jackets",
        attributes: ["varsity jacket", "jacket with leather sleeves"],
        description: "High-end street varsity. Melton wool body paired with top-grain genuine cowhide leather sleeves. Finished with detailed chenille patches on the chest and sleeves.",
        image: "assets/products/jk-leather-1.jpeg",
        images: [
            "assets/products/jk-leather-1.jpeg",
            "assets/products/jk-leather-2.jpeg",
            "assets/products/jk-leather-3.jpeg"
        ],
        specs: { fabric: "Melton Wool Body / Genuine Cowhide Leather Sleeves", weight: "N/A (Heavyweight)", fit: "Relaxed Varsity Fit", wash: "Professional Leather Clean" }
    },
    {
        id: "jk-cropvarsity",
        name: "Cropped Wool Varsity Jacket",
        category: "jackets",
        attributes: ["varsity jacket", "crop varsity jackets"],
        description: "Modernized crop cut varsity jacket for contemporary streetwear styling. Elongated ribbed cuffs and a cropped raw or elasticated hemline for a fashion-forward drape.",
        image: "assets/products/jk-cropvarsity-1.jpeg",
        images: [
            "assets/products/jk-cropvarsity-1.jpeg",
            "assets/products/jk-cropvarsity-2.jpeg",
            "assets/products/jk-cropvarsity-3.jpeg"
        ],
        specs: { fabric: "80% Melton Wool / 20% Polyester", weight: "500 GSM Wool", fit: "Cropped / Relaxed", wash: "Dry Clean Only" }
    }
];

/* ==========================================================================
   DYNAMIC GARMENT SVG GENERATOR
   ========================================================================== */
function generateGarmentSVG(category, attributes = [], mainColor = "#CCC9A1", accentColor = "#4C230A") {
    // Streetwear canvas color settings
    const baseCol = mainColor; // Dry Sage or Walnut or custom
    const ribCol = accentColor;

    // Check attributes to apply patterns or prints
    let isCamo = attributes.includes("cemo print shorts") || attributes.includes("camo print shorts") || attributes.includes("sublimation tracksuits distressed");
    let isWashed = attributes.includes("washed looked") || attributes.includes("sublimation tracksuits distressed");
    let isRhinestones = attributes.includes("shorts with rhinestones") || attributes.includes("ladies tracksuits with rhinestones");
    let isRaw = attributes.includes("raw hemed") || attributes.includes("raw hemed shorts");
    let isAllover = attributes.includes("allover print tshirts") || attributes.includes("allover print sweatshirts") || attributes.includes("allover printed") || attributes.includes("allover printed suits");
    let isPatches = attributes.includes("hoodie with distressed patches") || attributes.includes("shorts with patches");
    let isDouble = attributes.includes("double layer shirts") || attributes.includes("double cap hoodie") || attributes.includes("double layer sweatshirts");

    let patternDef = "";
    let fillFilter = "";

    // 1. Add pattern or texture definitions
    if (isCamo) {
        patternDef = `
            <pattern id="camoPat" width="100" height="100" patternUnits="userSpaceOnUse">
                <rect width="100" height="100" fill="${baseCol}"/>
                <path d="M 10 10 Q 30 15 25 35 Q 20 50 40 60 Q 60 70 50 90 Q 25 90 20 70 Z" fill="${accentColor}" opacity="0.65"/>
                <path d="M 60 10 Q 85 5 90 25 Q 95 45 75 60 Q 55 60 60 40 Z" fill="#6A6553" opacity="0.8"/>
                <path d="M 30 50 Q 40 40 50 50 Q 60 60 55 70 Q 40 80 30 70 Z" fill="#2E2C24" opacity="0.5"/>
            </pattern>
        `;
    }

    if (isWashed) {
        patternDef += `
            <filter id="washFilter">
                <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.15 0" />
                <feComposite operator="in" in2="SourceGraphic" />
                <feBlend mode="multiply" in="SourceGraphic" result="blend" />
            </filter>
        `;
        fillFilter = 'filter="url(#washFilter)"';
    }

    let svgContent = "";

    // Generate path based on category
    if (category === "t-shirts" || category === "sweatshirts") {
        const isSweatshirt = category === "sweatshirts";
        const sleeveLength = isSweatshirt ? "L 20 280 L 60 290 L 100 180" : "L 40 150 L 90 140 L 120 90";
        const bodyFitWidth = attributes.includes("boxy fit") ? "130" : "115";

        svgContent = `
            <svg viewBox="0 0 400 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    ${patternDef}
                </defs>
                
                <!-- Background shadow -->
                <rect width="400" height="500" fill="#FAF9F6" />
                <circle cx="200" cy="250" r="170" fill="#EAE8E2" opacity="0.4" />
                
                <!-- Double layer sleeve backdrop -->
                ${isDouble ? `
                <path d="M 100 80 L 70 80 L 10 260 L 50 270 L 100 140 Z" fill="${accentColor}" />
                <path d="M 300 80 L 330 80 L 390 260 L 350 270 L 300 140 Z" fill="${accentColor}" />
                ` : ''}

                <!-- Main Garment Path -->
                <g ${fillFilter}>
                    <path d="
                        M 160 50 
                        Q 200 65 240 50 
                        L 300 80 
                        L 360 140 
                        L 320 180 
                        L 290 140 
                        L 285 400 
                        L 115 400 
                        L 110 140 
                        L 80 180 
                        L 40 140 
                        L 100 80 
                        Z" 
                        fill="${isCamo ? 'url(#camoPat)' : baseCol}" 
                        stroke="#121110" stroke-width="3" stroke-linejoin="round" />
                    
                    <!-- Long sleeves for sweatshirt -->
                    ${isSweatshirt ? `
                    <!-- Left Sleeve -->
                    <path d="M 100 80 L 80 180 L 30 360 L 0 340 L 80 140 Z" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="3" />
                    <!-- Right Sleeve -->
                    <path d="M 300 80 L 320 180 L 370 360 L 400 340 L 320 140 Z" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="3" />
                    ` : ''}
                </g>

                <!-- Ribbed Collar -->
                <path d="M 160 50 Q 200 68 240 50 Q 200 55 160 50" fill="none" stroke="#121110" stroke-width="4" />
                <path d="M 160 50 Q 200 38 240 50 Q 200 45 160 50" fill="${ribCol}" stroke="#121110" stroke-width="2" />

                <!-- Raw Hem styling -->
                ${isRaw ? `
                <path d="M 115 400 L 285 400" stroke="#121110" stroke-width="2" stroke-dasharray="4,6" />
                <path d="M 110 395 L 290 395" stroke="#8A857C" stroke-width="1.5" stroke-dasharray="10,8" />
                ` : `
                <!-- standard hem fold stitch -->
                <path d="M 116 390 L 284 390" stroke="#121110" stroke-width="1" opacity="0.4" />
                `}
                
                <!-- Allover print graphic elements -->
                ${isAllover ? `
                <g opacity="0.8">
                    <!-- Geometric raw street graphic print -->
                    <polygon points="150,150 250,150 220,300 180,300" fill="none" stroke="${accentColor}" stroke-width="5" />
                    <text x="200" y="220" font-family="'Montserrat', sans-serif" font-size="28" font-weight="900" text-anchor="middle" fill="${accentColor}">INGENIOUS</text>
                    <text x="200" y="250" font-family="'Inter', sans-serif" font-size="10" font-weight="700" letter-spacing="4" text-anchor="middle" fill="${accentColor}">INDUSTRIES</text>
                </g>
                ` : `
                <!-- Tonal Minimal Brand Embroidery -->
                <text x="200" y="150" font-family="'Montserrat', sans-serif" font-size="10" font-weight="800" letter-spacing="2" text-anchor="middle" fill="${accentColor}" opacity="0.3">INGENIOUS</text>
                `}
            </svg>
        `;
    }
    else if (category === "hoodies") {
        const isOversized = attributes.includes("oversized");
        const scaleX = isOversized ? "1.15" : "1";

        svgContent = `
            <svg viewBox="0 0 400 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    ${patternDef}
                </defs>
                
                <!-- Background shadow -->
                <rect width="400" height="500" fill="#FAF9F6" />
                <circle cx="200" cy="250" r="170" fill="#EAE8E2" opacity="0.4" />
                
                <!-- Hoodies Main Body -->
                <g ${fillFilter} transform="translate(200, 250) scale(${scaleX}, 1) translate(-200, -250)">
                    <!-- Sleeves -->
                    <path d="M 100 110 L 40 240 L 20 380 L 50 390 L 80 270 L 100 160 Z" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="3"/>
                    <path d="M 300 110 L 360 240 L 380 380 L 350 390 L 320 270 L 300 160 Z" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="3"/>
                    
                    <!-- Kangaroo pocket -->
                    <path d="M 140 290 L 260 290 L 280 360 L 120 360 Z" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="2.5" />
                    <path d="M 140 290 L 120 330 M 260 290 L 280 330" stroke="#121110" stroke-width="2" />
                    
                    <!-- Body torso -->
                    <path d="M 100 110 L 300 110 L 300 380 L 100 380 Z" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="3"/>
                </g>

                <!-- Ribbed Waistband -->
                <rect x="${isOversized ? '75' : '95'}" y="380" width="${isOversized ? '250' : '210'}" height="25" fill="${ribCol}" stroke="#121110" stroke-width="3" />

                <!-- Hood Details -->
                <!-- Double cap hoodie layered hoods -->
                ${isDouble ? `
                <path d="M 130 110 Q 110 -10 200 5 Q 290 -10 270 110 Q 200 90 130 110" fill="${accentColor}" stroke="#121110" stroke-width="2.5"/>
                ` : ''}
                <path d="M 140 110 Q 120 10 200 20 Q 280 10 260 110 Q 200 100 140 110" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="3"/>
                <path d="M 200 20 Q 200 100 200 100" stroke="#121110" stroke-width="2" opacity="0.3"/>

                <!-- Distressed patches style -->
                ${isPatches ? `
                <rect x="110" y="150" width="45" height="35" rx="5" fill="#5A3A25" stroke="#121110" stroke-width="1.5" stroke-dasharray="3,3" />
                <path d="M 105 145 L 115 155 M 155 145 L 145 155" stroke="#8A857C" stroke-width="2" />
                <circle cx="280" cy="200" r="15" fill="#6E5D4B" stroke="#121110" stroke-width="1" stroke-dasharray="2,2"/>
                ` : ''}

                <!-- Rhinestones shiny star details -->
                ${isRhinestones ? `
                <g fill="#FFFFFF" opacity="0.9">
                    <!-- Sparkle shapes -->
                    <path d="M 200 160 Q 200 175 215 175 Q 200 175 200 190 Q 200 175 185 175 Q 200 175 200 160" />
                    <path d="M 170 180 Q 170 188 178 188 Q 170 188 170 196 Q 170 188 162 188 Q 170 188 170 180" />
                    <path d="M 230 185 Q 230 193 238 193 Q 230 193 230 201 Q 230 193 222 193 Q 230 193 230 185" />
                    <!-- Sparkly circles -->
                    <circle cx="200" cy="175" r="2" fill="#E5D8B8"/>
                    <circle cx="170" cy="188" r="1" fill="#E5D8B8"/>
                    <circle cx="230" cy="193" r="1.5" fill="#E5D8B8"/>
                </g>
                ` : `
                <!-- Small Center Crest -->
                <text x="200" y="160" font-family="'Montserrat', sans-serif" font-size="12" font-weight="800" text-anchor="middle" fill="${accentColor}">I.I</text>
                `}

                <!-- Raw Hem Hoodie bottom alternative -->
                ${isRaw ? `
                <rect x="95" y="380" width="210" height="25" fill="#FAF9F6" stroke="none" />
                <path d="M 100 380 L 300 380" stroke="#121110" stroke-width="3" stroke-dasharray="4,4" />
                ` : ''}
            </svg>
        `;
    }
    else if (category === "shorts") {
        const isDenim = attributes.includes("denim shorts");
        const isLong = attributes.includes("3/4 shorts ( long nikker )");
        const lengthY = isLong ? "400" : "330";

        svgContent = `
            <svg viewBox="0 0 400 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    ${patternDef}
                </defs>
                
                <!-- Background shadow -->
                <rect width="400" height="500" fill="#FAF9F6" />
                <circle cx="200" cy="250" r="170" fill="#EAE8E2" opacity="0.4" />
                
                <g ${fillFilter}>
                    <!-- Main shorts outline -->
                    <path d="
                        M 130 120 
                        L 270 120 
                        L 320 150 
                        L 330 ${lengthY} 
                        L 220 ${lengthY} 
                        L 200 240
                        L 180 ${lengthY} 
                        L 70 ${lengthY} 
                        L 80 150 
                        Z" 
                        fill="${isCamo ? 'url(#camoPat)' : (isDenim ? '#2A4E6C' : baseCol)}" 
                        stroke="#121110" stroke-width="3" stroke-linejoin="round" />
                </g>

                <!-- Elastic Waistband -->
                <rect x="127" y="105" width="146" height="25" fill="${isDenim ? '#1C344A' : ribCol}" stroke="#121110" stroke-width="3" />
                
                <!-- Drawstrings -->
                <path d="M 185 130 Q 185 180 170 190" fill="none" stroke="#121110" stroke-width="3" stroke-linecap="round" />
                <path d="M 215 130 Q 215 180 230 195" fill="none" stroke="#121110" stroke-width="3" stroke-linecap="round" />
                
                <!-- Denim Contrast Stitching -->
                ${isDenim ? `
                <path d="M 130 120 L 200 240 L 270 120" stroke="#DCA24C" stroke-width="1.5" stroke-dasharray="3,3" fill="none"/>
                <path d="M 80 150 L 320 150" stroke="#DCA24C" stroke-width="1" stroke-dasharray="4,4" fill="none"/>
                <!-- Pockets -->
                <path d="M 95 180 Q 115 190 125 170" stroke="#DCA24C" stroke-width="2" fill="none"/>
                <path d="M 305 180 Q 285 190 275 170" stroke="#DCA24C" stroke-width="2" fill="none"/>
                ` : ''}

                <!-- Rhinestone detailing -->
                ${isRhinestones ? `
                <g fill="#FFFFFF" opacity="0.95">
                    <circle cx="120" cy="250" r="2" /> <circle cx="125" cy="255" r="2" />
                    <circle cx="130" cy="260" r="2" /> <circle cx="135" cy="255" r="2" />
                    <circle cx="140" cy="250" r="2" />
                    <text x="130" y="240" font-family="'Montserrat', sans-serif" font-size="10" fill="#FFF">SHINE</text>
                </g>
                ` : ''}

                <!-- Raw hem shorts -->
                ${isRaw ? `
                <path d="M 70 ${lengthY} L 180 ${lengthY}" stroke="#121110" stroke-width="2" stroke-dasharray="3,4" />
                <path d="M 220 ${lengthY} L 330 ${lengthY}" stroke="#121110" stroke-width="2" stroke-dasharray="3,4" />
                ` : ''}
            </svg>
        `;
    }
    else if (category === "tracksuits") {
        let isFlare = attributes.some(attr => attr.includes("flare") || attr.includes("flared"));

        svgContent = `
            <svg viewBox="0 0 400 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    ${patternDef}
                </defs>
                
                <!-- Background shadow -->
                <rect width="400" height="500" fill="#FAF9F6" />
                <circle cx="200" cy="250" r="170" fill="#EAE8E2" opacity="0.4" />

                <!-- Mini Tracksuit Layout: Hoodie on Top, Pants below -->
                <g ${fillFilter}>
                    <!-- Hoodie top half -->
                    <path d="M 120 70 L 280 70 L 320 200 L 290 210 L 270 170 L 270 230 L 130 230 L 130 170 L 110 210 L 80 200 Z" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="2.5" />
                    <!-- Pants lower half -->
                    <path d="M 140 240 L 260 240 L 290 460 L ${isFlare ? '310' : '250'} 460 L 200 300 L ${isFlare ? '90' : '150'} 460 L 110 460 Z" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="2.5" />
                </g>

                <!-- Waist rib & cuffs -->
                <rect x="135" y="225" width="130" height="10" fill="${ribCol}" stroke="#121110" stroke-width="2"/>
                <rect x="138" y="238" width="124" height="8" fill="${ribCol}" stroke="#121110" stroke-width="1.5"/>

                <!-- Hood overlay -->
                <path d="M 160 70 Q 140 10 200 20 Q 260 10 240 70 Q 200 65 160 70" fill="${isCamo ? 'url(#camoPat)' : baseCol}" stroke="#121110" stroke-width="2"/>

                <!-- Tracksuit Rhinestones -->
                ${isRhinestones ? `
                <g fill="#FFFFFF" opacity="0.9">
                    <!-- Rhinestones on chest -->
                    <circle cx="200" cy="110" r="1.5" />
                    <circle cx="190" cy="115" r="1.5" />
                    <circle cx="210" cy="115" r="1.5" />
                    <!-- Rhinestones side stripe on leg -->
                    <circle cx="125" cy="280" r="1.5" />
                    <circle cx="123" cy="310" r="1.5" />
                    <circle cx="120" cy="340" r="1.5" />
                </g>
                ` : ''}

                <!-- Sublimation / distressed texture details -->
                ${attributes.includes("sublimation tracksuits distressed") ? `
                <!-- Distressed knee tears -->
                <path d="M 140 330 Q 155 330 160 327" stroke="#121110" stroke-width="2" />
                <path d="M 240 345 Q 255 345 260 342" stroke="#121110" stroke-width="2" />
                ` : ''}
            </svg>
        `;
    }
    else if (category === "jackets") {
        let isLeatherSleeves = attributes.includes("jacket with leather sleeves");
        let isCrop = attributes.includes("crop varsity jackets");
        const bodyHeight = isCrop ? "320" : "360";

        svgContent = `
            <svg viewBox="0 0 400 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <!-- Background shadow -->
                <rect width="400" height="500" fill="#FAF9F6" />
                <circle cx="200" cy="250" r="170" fill="#EAE8E2" opacity="0.4" />

                <!-- Left sleeve -->
                <path d="M 100 120 L 30 360 L 60 370 L 115 170 Z" fill="${isLeatherSleeves ? '#FFFFFF' : accentColor}" stroke="#121110" stroke-width="3" />
                
                <!-- Right sleeve -->
                <path d="M 300 120 L 370 360 L 340 370 L 285 170 Z" fill="${isLeatherSleeves ? '#FFFFFF' : accentColor}" stroke="#121110" stroke-width="3" />

                <!-- Jacket Body Torso -->
                <path d="M 100 120 L 300 120 L 300 ${bodyHeight} L 100 ${bodyHeight} Z" fill="${baseCol}" stroke="#121110" stroke-width="3" />

                <!-- Contrast Button Placket down the middle -->
                <line x1="200" y1="120" x2="200" y2="${bodyHeight}" stroke="#121110" stroke-width="3" />
                <circle cx="200" cy="160" r="5" fill="#FAF9F6" stroke="#121110" stroke-width="2" />
                <circle cx="200" cy="210" r="5" fill="#FAF9F6" stroke="#121110" stroke-width="2" />
                <circle cx="200" cy="260" r="5" fill="#FAF9F6" stroke="#121110" stroke-width="2" />
                <circle cx="200" cy="310" r="5" fill="#FAF9F6" stroke="#121110" stroke-width="2" />

                <!-- Ribbed Collar -->
                <path d="M 155 120 Q 200 160 245 120 Q 200 100 155 120" fill="${accentColor}" stroke="#121110" stroke-width="2.5" />
                <!-- Collar Rib Stripes -->
                <path d="M 160 116 Q 200 150 240 116" stroke="#FAF9F6" stroke-width="1.5" fill="none" />

                <!-- Ribbed Waistband -->
                <rect x="97" y="${bodyHeight}" width="206" height="25" fill="${accentColor}" stroke="#121110" stroke-width="3" />
                <line x1="97" y1="${parseFloat(bodyHeight) + 12}" x2="303" y2="${parseFloat(bodyHeight) + 12}" stroke="#FAF9F6" stroke-width="2" />

                <!-- Ribbed Cuffs -->
                <polygon points="25,350 40,345 55,365 40,370" fill="${accentColor}" stroke="#121110" stroke-width="2" />
                <polygon points="375,350 360,345 345,365 360,370" fill="${accentColor}" stroke="#121110" stroke-width="2" />

                <!-- Chenille Patch "I" on Chest -->
                <rect x="125" y="150" width="25" height="40" rx="3" fill="${accentColor}" stroke="#121110" stroke-width="1.5" />
                <text x="137" y="180" font-family="'Montserrat', sans-serif" font-size="24" font-weight="900" text-anchor="middle" fill="#FAF9F6">I</text>
            </svg>
        `;
    }

    return "data:image/svg+xml;utf8," + encodeURIComponent(svgContent.trim());
}

/* ==========================================================================
   APP ROUTER & VIEWS RENDERING
   ========================================================================== */
const App = {
    // Current Application State
    state: {
        activePage: "home",
        filters: {
            category: "",
            attributes: []
        },
        searchQuery: "",
        heroActiveIndex: 0,
        heroInterval: null,
        lightboxActiveIndex: null
    },

    // Initialize App
    init: function () {
        this.bindEvents();
        this.handleRouting();
        this.initScrollAnimations();
    },

    // Bind Global Event Listeners
    bindEvents: function () {
        // Hash routing listener
        window.addEventListener("hashchange", () => this.handleRouting());

        // Navigation logo scroll to top/home
        document.getElementById("nav-logo").addEventListener("click", () => {
            window.location.hash = "#home";
        });

        // Footer logo should also go home
        const footerLogo = document.getElementById("footer-logo");
        if (footerLogo) {
            footerLogo.addEventListener("click", () => {
                window.location.hash = "#home";
            });
        }

        // Mobile toggle trigger
        const menuToggle = document.querySelector(".mobile-nav-toggle");
        const drawer = document.querySelector(".mobile-drawer");
        const drawerClose = document.querySelector(".drawer-close");

        menuToggle.addEventListener("click", () => {
            drawer.classList.add("open");
        });

        drawerClose.addEventListener("click", () => {
            drawer.classList.remove("open");
        });

        // Drawer links close navigation
        const drawerLinks = document.querySelectorAll(".drawer-link, .drawer-sublink");
        drawerLinks.forEach(link => {
            link.addEventListener("click", (e) => {
                // If it is a dropdown trigger, let it open/close instead of closing drawer
                if (link.parentElement.classList.contains("drawer-dropdown-trigger")) {
                    link.parentElement.classList.toggle("open");
                    return;
                }
                drawer.classList.remove("open");
            });
        });

        // Handle category links clicking in main nav dropdown
        document.querySelectorAll(".dropdown-menu a, .nested-menu a").forEach(link => {
            link.addEventListener("click", (e) => {
                // Small delay to ensure hash change completes before rendering
                setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
            });
        });
    },

    // Router Logic
    handleRouting: function () {
        const hash = window.location.hash || "#home";
        const page = hash.split("?")[0].replace("#", "");
        const container = document.getElementById("app-content");

        // Extract query parameters
        const queryParams = {};
        if (hash.includes("?")) {
            const rawParams = hash.split("?")[1].split("&");
            rawParams.forEach(param => {
                const [key, val] = param.split("=");
                queryParams[key] = decodeURIComponent(val);
            });
        }

        // Page transition animation
        container.classList.add('page-exit');
        setTimeout(() => {
            // Set active state in header
            this.updateActiveNav(page);

            // Clear hero slider interval if moving away from home
            if (this.state.heroInterval && page !== "home") {
                clearInterval(this.state.heroInterval);
                this.state.heroInterval = null;
            }

            // Load specific views
            this.state.activePage = page;
            window.scrollTo(0, 0);

            const renderMap = {
                "home": this.renderHome,
                "about": this.renderAbout,
                "products": () => this.renderProducts(queryParams),
                "product-detail": () => this.renderProductDetail(queryParams.id),
                "contact": this.renderContact
            };

            (renderMap[page] || this.renderHome).call(this);

            container.classList.remove('page-exit');
            container.classList.add('page-enter');
            setTimeout(() => container.classList.remove('page-enter'), 500);
            this.initScrollAnimations(); // Re-initialize for new page content
        }, 300);
    },

    // Update Navbar Active Link Style
    updateActiveNav: function (page) {
        document.querySelectorAll(".nav-menu .nav-link").forEach(link => {
            if (link.getAttribute("data-page") === page) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    },

    /* ==========================================================================
       VIEW: HOME PAGE
       ========================================================================== */
    renderHome: function () {
        const container = document.getElementById("app-content");

        // SVG background mockups colored in our palette
        const tshirtMock = generateGarmentSVG("t-shirts", ["boxy fit", "washed looked"], "#CCC9A1", "#4C230A");
        const hoodieMock = generateGarmentSVG("hoodies", ["oversized"], "#4C230A", "#CCC9A1");
        const jacketMock = generateGarmentSVG("jackets", ["varsity jacket", "jacket with leather sleeves"], "#CCC9A1", "#4C230A");

        const featuredProductsHTML = PRODUCTS.slice(0, 4).map(p => {
            let mColor = "#CCC9A1";
            let aColor = "#4C230A";
            if (p.category === "hoodies" || p.category === "tracksuits" || p.id.includes("walnut")) { mColor = "#4C230A"; aColor = "#CCC9A1"; }
            const productImage = p.images[0];
            return `
            <div class="featured-product-card" onclick="window.location.hash='#product-detail?id=${p.id}'">
                <div class="featured-img-box">
                    <span class="featured-badge badge-featured">Featured</span>
                    <img src="${productImage}" alt="${p.name}">
                    <div class="featured-card-link"></div>
                </div>
                <div class="featured-info">
                    <div class="featured-cat-label">${p.category}</div>
                    <h3 class="featured-name">${p.name}</h3>
                    <div class="featured-attrs">
                        ${p.attributes.slice(0, 2).map(attr => `<span class="featured-attr-pill">${attr}</span>`).join('')}
                    </div>
                </div>
            </div>
            `;
        }).join('');

        const newArrivalsHTML = PRODUCTS.slice(4, 8).map(p => {
            let mColor = "#CCC9A1";
            let aColor = "#4C230A";
            if (p.category === "hoodies" || p.category === "tracksuits" || p.id.includes("walnut")) { mColor = "#4C230A"; aColor = "#CCC9A1"; }
            const productImage = p.images[0];
            return `
            <div class="featured-product-card" onclick="window.location.hash='#product-detail?id=${p.id}'">
                <div class="featured-img-box">
                    <span class="featured-badge badge-new">New</span>
                    <img src="${productImage}" alt="${p.name}">
                    <div class="featured-card-link"></div>
                </div>
                <div class="featured-info">
                    <div class="featured-cat-label">${p.category}</div>
                    <h3 class="featured-name">${p.name}</h3>
                    <div class="featured-attrs">
                        ${p.attributes.slice(0, 2).map(attr => `<span class="featured-attr-pill">${attr}</span>`).join('')}
                    </div>
                </div>
            </div>
            `;
        }).join('');

        container.innerHTML = `
            <!-- Hero Slider Section -->
            <section class="hero-section">
                <div class="hero-slider">
                    <!-- Slide 1 (Original User Banner) -->
                    <a href="#products?category=t-shirts" class="slide active">
                        <div class="slide-bg">
                            <img src="assets/banner_1.jpg" alt="INGENIOUS INDUSTRIES Streetwear collection">
                        </div>
                    </a>
                    
                    <!-- Slide 2 (Lookbook - Sage & Walnut) -->
                    <a href="#products?category=hoodies" class="slide">
                        <div class="slide-bg">
                            <img src="assets/banner_2.jpeg" alt="INGENIOUS INDUSTRIES Hoodies">
                        </div>
                    </a>

                    <!-- Slide 3 (Varsity Jackets) -->
                    <a href="#products?category=jackets" class="slide">
                        <div class="slide-bg">
                            <img src="assets/banner_3.jpeg" alt="INGENIOUS INDUSTRIES Jackets">
                        </div>
                    </a>

                    <!-- Slide 4 (Tracksuits) -->
                    <a href="#products?category=tracksuits" class="slide">
                        <div class="slide-bg">
                            <img src="assets/banner_4.jpeg" alt="INGENIOUS INDUSTRIES Tracksuits">
                        </div>
                    </a>
                </div>

                <!-- Slider arrows -->
                <button class="slider-arrow arrow-prev"><i class="fas fa-chevron-left"></i></button>
                <button class="slider-arrow arrow-next"><i class="fas fa-chevron-right"></i></button>

                <!-- Slider dots -->
                <div class="slider-dots">
                    <button class="slider-dot active" data-index="0"></button>
                    <button class="slider-dot" data-index="1"></button>
                    <button class="slider-dot" data-index="2"></button>
                    <button class="slider-dot" data-index="3"></button>
                </div>
            </section>

            <!-- Stats Banner -->
            <section class="stats-banner animate-on-scroll">
                <div class="container">
                    <div class="stats-grid">
                        <div class="stat-item">
                            <span class="stat-number">50K+</span>
                            <span class="stat-label">Units Manufactured</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">10+</span>
                            <span class="stat-label">Years Experience</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">100%</span>
                            <span class="stat-label">Custom Patterns</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">24/7</span>
                            <span class="stat-label">Global Support</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Collections Banner (Home only) -->
            <section class="section-padding collections-section animate-on-scroll">
                <div class="container">
                    <div class="section-header-row" style="margin-bottom: 2rem; gap: 1rem; align-items: center; justify-content: space-between;">
                        <div>
                            <span class="slide-tag" style="color: var(--dark-walnut);">SHOP BY COLLECTION</span>
                            <h2>Subcategory Collections</h2>
                        </div>
                        <a href="#products" class="view-all-link">Explore All Collections</a>
                    </div>
                    <div class="collections-grid">
                        <div class="collection-card">
                            <a href="#products?category=t-shirts" class="collection-image-link">
                                <img src="assets/cat_tshirts.png" alt="T-shirts Collection">
                            </a>
                        </div>
                        <div class="collection-card">
                            <a href="#products?category=hoodies" class="collection-image-link">
                                <img src="assets/cat_hoodies.png" alt="Hoodies Collection">
                            </a>
                        </div>
                        <div class="collection-card">
                            <a href="#products?category=shorts" class="collection-image-link">
                                <img src="assets/cat_shorts.png" alt="Shorts Collection">
                            </a>
                        </div>
                        <div class="collection-card">
                            <a href="#products?category=tracksuits" class="collection-image-link">
                                <img src="assets/cat_tracksuits.png" alt="Tracksuits Collection">
                            </a>
                        </div>
                        <div class="collection-card">
                            <a href="#products?category=sweatshirts" class="collection-image-link">
                                <img src="assets/cat_sweatshirts.png" alt="Sweatshirts Collection">
                            </a>
                        </div>
                        <div class="collection-card">
                            <a href="#products?category=jackets" class="collection-image-link">
                                <img src="assets/cat_jackets.jpeg" alt="Jackets Collection">
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Brand Philosophy Section -->
            <section class="section-padding philosophy-section animate-on-scroll">
                <div class="container">
                    <div class="philosophy-grid">
                        <div class="philosophy-content">
                            <span class="slide-tag" style="color: var(--dark-walnut);">OUR VISION</span>
                            <h2>INGENIOUS APPAREL</h2>
                            <p>
                                At INGENIOUS INDUSTRIES, we bypass standard manufacturing guidelines to bring you premium streetwear. Our designs emphasize raw hems, washed textures, oversized shoulders, and premium embellishments.
                            </p>
                            <p>
                                Situated in the manufacturing heartland of Sialkot, Pakistan, we combine traditional craftsmanship with state-of-the-art pigment washing, embroidery, and sewing technology. 
                            </p>
                            <a href="#about" class="btn-primary" style="margin-top: 1rem;">Our Story</a>
                        </div>
                        <div class="philosophy-image">
                            <img src="assets/lookbook/lookbook_1.png" alt="INGENIOUS lookbook poster">
                        </div>
                    </div>
                </div>
            </section>

            <!-- Featured Products -->
            <section class="section-padding home-products-section animate-on-scroll">
                <div class="container">
                    <div class="section-header-row">
                        <div>
                            <span class="slide-tag" style="color: var(--dark-walnut);">HANDPICKED</span>
                            <h2>FEATURED PRODUCTS</h2>
                        </div>
                        <a href="#products" class="view-all-link">View All Catalog</a>
                    </div>
                    <div class="featured-grid">
                        ${featuredProductsHTML}
                    </div>
                </div>
            </section>

            <!-- New Arrivals -->
            <section class="section-padding home-products-section alt-bg animate-on-scroll">
                <div class="container">
                    <div class="section-header-row">
                        <div>
                            <span class="slide-tag" style="color: var(--dark-walnut);">FRESH DROPS</span>
                            <h2>NEW ARRIVALS</h2>
                        </div>
                        <a href="#products" class="view-all-link">Shop Latest</a>
                    </div>
                    <div class="featured-grid">
                        ${newArrivalsHTML}
                    </div>
                </div>
            </section>

            <!-- Lookbook Section (Masonry Grid with user tall PNGs) -->
            <section class="section-padding lookbook-section animate-on-scroll">
                <div class="container">
                    <h2 class="text-center-h2" style="text-align: center; margin-bottom: 1.5rem;">URBAN LOOKBOOK</h2>
                    <p style="text-align: center; max-width: 600px; margin: 0 auto 4rem auto; color: var(--gray);">
                        Explore the aesthetics of INGENIOUS INDUSTRIES. Click any panel to view the full resolution artwork.
                    </p>
                    <div class="lookbook-gallery">
                        <div class="lookbook-item" data-index="0">
                            <img src="assets/lookbook/lookbook_2.png" alt="Lookbook 2">
                            <div class="lookbook-hover"><div class="lookbook-hover-icon"><i class="fas fa-expand"></i></div></div>
                        </div>
                        <div class="lookbook-item" data-index="1">
                            <img src="assets/lookbook/lookbook_3.png" alt="Lookbook 3">
                            <div class="lookbook-hover"><div class="lookbook-hover-icon"><i class="fas fa-expand"></i></div></div>
                        </div>
                        <div class="lookbook-item" data-index="2">
                            <img src="assets/lookbook/lookbook_4.png" alt="Lookbook 4">
                            <div class="lookbook-hover"><div class="lookbook-hover-icon"><i class="fas fa-expand"></i></div></div>
                        </div>
                        <div class="lookbook-item" data-index="3">
                            <img src="assets/lookbook/lookbook_5.png" alt="Lookbook 5">
                            <div class="lookbook-hover"><div class="lookbook-hover-icon"><i class="fas fa-expand"></i></div></div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Features Grid -->
            <section class="section-padding bg-dark animate-on-scroll">
                <div class="container">
                    <h2 class="text-center-h2" style="text-align: center; margin-bottom: 3rem;">OUR PROCESS</h2>
                    <div class="about-features">
                        <div class="feature-card" style="background-color: var(--dark-gray); border-color: rgba(255,255,255,0.05);">
                            <div class="feature-icon" style="color: var(--dry-sage);"><i class="fas fa-scissors"></i></div>
                            <h3>CUSTOM SILHOUETTES</h3>
                            <p>We craft our own patterns focusing on modern drop shoulders, cropped waistbands, and flared cuffs.</p>
                        </div>
                        <div class="feature-card" style="background-color: var(--dark-gray); border-color: rgba(255,255,255,0.05);">
                            <div class="feature-icon" style="color: var(--dry-sage);"><i class="fas fa-tint"></i></div>
                            <h3>COMPLEX WASHES</h3>
                            <p>Using pigment, stone, and enzyme washing to produce the vintage, worn textures favored in high street fashion.</p>
                        </div>
                        <div class="feature-card" style="background-color: var(--dark-gray); border-color: rgba(255,255,255,0.05);">
                            <div class="feature-icon" style="color: var(--dry-sage);"><i class="fas fa-gem"></i></div>
                            <h3>PREMIUM FINISHES</h3>
                            <p>From hotfix rhinestones to chenille patches and raw rolled hems, each piece is engineered with detail.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Lightbox Modal container -->
            <div class="lightbox-modal">
                <div class="lightbox-content">
                    <button class="lightbox-close"><i class="fas fa-times"></i></button>
                    <img class="lightbox-image" src="" alt="Lookbook Fullscreen">
                </div>
            </div>
        `;

        this.initSlider();
        this.initLightbox();
    },

    // Home Hero Slider JS
    initSlider: function () {
        const slides = document.querySelectorAll(".slide");
        const dots = document.querySelectorAll(".slider-dot");
        const prevBtn = document.querySelector(".arrow-prev");
        const nextBtn = document.querySelector(".arrow-next");

        let activeIndex = 0;
        const totalSlides = slides.length;

        const changeSlide = (index) => {
            slides[activeIndex].classList.remove("active");
            dots[activeIndex].classList.remove("active");

            activeIndex = (index + totalSlides) % totalSlides;
            this.state.heroActiveIndex = activeIndex;

            slides[activeIndex].classList.add("active");
            dots[activeIndex].classList.add("active");
        };

        // Arrow controls
        prevBtn.addEventListener("click", () => {
            changeSlide(activeIndex - 1);
            resetTimer();
        });

        nextBtn.addEventListener("click", () => {
            changeSlide(activeIndex + 1);
            resetTimer();
        });

        // Dot controls
        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                changeSlide(index);
                resetTimer();
            });
        });

        // Autoplay Interval
        const startTimer = () => {
            this.state.heroInterval = setInterval(() => {
                changeSlide(activeIndex + 1);
            }, 3000);
        };

        const resetTimer = () => {
            clearInterval(this.state.heroInterval);
            startTimer();
        };

        startTimer();
    },

    // Lightbox modal for lookbook
    initLightbox: function () {
        const lookbookItems = document.querySelectorAll(".lookbook-item");
        const lightbox = document.querySelector(".lightbox-modal");
        const lightboxImg = lightbox.querySelector(".lightbox-image");
        const lightboxClose = lightbox.querySelector(".lightbox-close");

        const imagesList = [
            "assets/lookbook/lookbook_2.png",
            "assets/lookbook/lookbook_3.png",
            "assets/lookbook/lookbook_4.png",
            "assets/lookbook/lookbook_5.png"
        ];

        lookbookItems.forEach(item => {
            item.addEventListener("click", () => {
                const index = parseInt(item.getAttribute("data-index"));
                this.state.lightboxActiveIndex = index;
                lightboxImg.src = imagesList[index];
                lightbox.style.display = "flex";
                document.body.style.overflow = "hidden"; // disable scroll
            });
        });

        lightboxClose.addEventListener("click", () => {
            lightbox.style.display = "none";
            document.body.style.overflow = "auto";
        });

        // Click outside closes lightbox
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox || e.target === lightbox.querySelector(".lightbox-content")) {
                lightbox.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });
    },

    // Scroll-triggered animations
    initScrollAnimations: function () {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        if (!animatedElements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        animatedElements.forEach(el => {
            observer.observe(el);
        });

        // Add animation classes to individual cards for a staggered effect
        document.querySelectorAll('.featured-grid, .collections-grid, .why-work-grid, .about-features, .payment-grid').forEach(grid => {
            const cards = grid.querySelectorAll('.featured-product-card, .collection-card, .why-card, .feature-card, .payment-card');
            cards.forEach((card, index) => {
                card.classList.add('animate-on-scroll');
                // Stagger the animation delay
                card.style.transitionDelay = `${index * 100}ms`;
            });
            // Re-observe these new elements
            cards.forEach(card => observer.observe(card));
        });
    },

    /* ==========================================================================
       VIEW: ABOUT US PAGE
       ========================================================================== */
    renderAbout: function () {
        const container = document.getElementById("app-content");
        container.innerHTML = `
            <section class="about-hero">
                <div class="container">
                    <span class="slide-tag" style="color: var(--dark-walnut);">MANUFACTURERS OF HIGH STREET STYLE</span>
                    <h1 style="font-size: clamp(2.2rem, 4.5vw, 3.8rem);">ABOUT INGENIOUS INDUSTRIES</h1>
                </div>
            </section>

            <section class="section-padding animate-on-scroll">
                <div class="container">
                    <div class="about-intro-grid">
                        <div class="about-intro-image">
                            <img src="assets/lookbook/lookbook_6.jpeg" alt="INGENIOUS brand concept image">
                        </div>
                        <div class="about-intro-content">
                            <h2>WHO WE ARE</h2>
                            <p>
                                Founded at the intersection of urban fashion culture and premium textile manufacturing, **INGENIOUS INDUSTRIES** has emerged as a premier manufacturer of high-quality streetwear catalog clothing. 
                            </p>
                            <p>
                                We don't make generic apparel. We study the cuts, drapes, washes, and raw details that define today's streetwear culture. From oversized boxy tees with drop shoulders to distressed fleece tracksuits, our catalog comprises pieces that feel premium, heavy, and raw.
                            </p>
                            <p>
                                Operating out of **Sialkot, Punjab, Pakistan**, we leverage a massive historical manufacturing base specializing in sportswear and garments. This positioning allows us to source premium long-staple cotton, operate state-of-the-art washing plants, and execute high-precision embellishments (chenille patches, hotfix rhinestone printing, and sublimation dye printing) under strict quality control.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section-padding why-work-section animate-on-scroll" style="border-top: 1px solid var(--light-gray);">
                <div class="container">
                    <h2 class="text-center-h2" style="text-align: center; margin-bottom: 1.5rem;">WHY WORK WITH US</h2>
                    <p style="text-align: center; max-width: 600px; margin: 0 auto 4rem auto; color: var(--gray);">
                        We work directly with wholesale buyers, retailers, and boutique streetwear brands globally, delivering unparalleled design flexibility.
                    </p>
                    <div class="why-work-grid">
                        <!-- Card 1 -->
                        <div class="why-card">
                            <span class="why-num">01</span>
                            <h3>Custom Cuts & Fit Templates</h3>
                            <p>We provide pre-patterned streetwear fits, including dropped shoulders, flared hemlines, boxy crop outlines, and stacked pants. We fit test every release.</p>
                        </div>
                        <!-- Card 2 -->
                        <div class="why-card">
                            <span class="why-num">02</span>
                            <h3>Specialized Fabric Wash</h3>
                            <p>We offer vintage washed aesthetics (pigment overdyes, mineral washes, acid stonewashes) that give our garments a luxurious, soft hand-feel and distinct street style.</p>
                        </div>
                        <!-- Card 3 -->
                        <div class="why-card">
                            <span class="why-num">03</span>
                            <h3>Direct Sialkot Sourcing</h3>
                            <p>By bypassing multiple layers of agents and middle-men, we manufacture directly in Sialkot, Pakistan, ensuring direct QC feedback and maximum cost efficiency.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Working Process Section -->
            <section class="section-padding process-section animate-on-scroll">
                <div class="container">
                    <div class="process-intro-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; margin-bottom: 3rem;">
                        <div class="process-intro-content">
                            <span class="slide-tag" style="color: var(--dry-sage);">MANUFACTURING EXCELLENCE</span>
                            <h2>OUR WORKING PROCESS</h2>
                            <p style="color: rgba(255,255,255,0.7); margin-top: 1rem;">
                                A streamlined, transparent manufacturing pipeline from concept to final delivery. We guide you through every step, ensuring quality, consistency, and alignment with your brand vision.
                            </p>
                        </div>
                        <div class="process-intro-image">
                            <img src="assets/working process.jpeg" alt="INGENIOUS Manufacturing Process" style="width: 80%; border-radius: 8px;">
                        </div>
                    </div>
                    <div class="process-timeline">
                        <div class="process-step">
                            <div class="process-content">
                                <h3>1. Consultation & Tech Pack</h3>
                                <p>We begin by reviewing your designs, tech packs, and fit requirements. If you don't have a tech pack, our team assists in finalizing silhouettes, fabrics, and wash techniques based on our extensive catalog.</p>
                            </div>
                            <div class="process-center">
                                <div class="process-dot">01</div>
                            </div>
                            <div class="process-image">
                                <img src="assets/process 1.jpeg" alt="Consultation & Tech Pack" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px;">
                            </div>
                        </div>
                        <div class="process-step">
                            <div class="process-image">
                                <img src="assets/process 2.jpeg" alt="Sampling & Fit Testing" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px;">
                            </div>
                            <div class="process-center">
                                <div class="process-dot">02</div>
                            </div>
                            <div class="process-content">
                                <h3>2. Sampling & Fit Testing</h3>
                                <p>We produce a pre-production sample focusing on pattern accuracy and raw details like drop shoulders or cropped hems. We adjust until the drape and fit match your vision perfectly.</p>
                            </div>
                        </div>
                        <div class="process-step">
                            <div class="process-content">
                                <h3>3. Bulk Production & Washing</h3>
                                <p>Upon sample approval, we move to bulk manufacturing. This phase includes our specialized washing processes—acid wash, pigment dye, or enzyme treatments—to achieve that vintage streetwear feel.</p>
                            </div>
                            <div class="process-center">
                                <div class="process-dot">03</div>
                            </div>
                            <div class="process-image">
                                <img src="assets/process 3.jpeg" alt="Bulk Production & Washing" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px;">
                            </div>
                        </div>
                        <div class="process-step">
                            <div class="process-image">
                                <img src="assets/process 4.jpeg" alt="Embellishment & QA" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px;">
                            </div>
                            <div class="process-center">
                                <div class="process-dot">04</div>
                            </div>
                            <div class="process-content">
                                <h3>4. Embellishment & QA</h3>
                                <p>We apply final details such as chenille patches, rhinestone pressing, and screen printing. Every garment undergoes rigorous QA to ensure stitching and wash consistency.</p>
                            </div>
                        </div>
                        <div class="process-step">
                            <div class="process-content">
                                <h3>5. Global Shipping</h3>
                                <p>Your order is tagged, poly-bagged, and securely packed. We handle international logistics, providing tracking from our Sialkot facility directly to your warehouse.</p>
                            </div>
                            <div class="process-center">
                                <div class="process-dot">05</div>
                            </div>
                            <div class="process-image">
                                <img src="assets/process 5.jpeg" alt="Global Shipping" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px;">
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Customization Offering -->
            <section class="section-padding custom-section animate-on-scroll">
                <div class="container">
                    <span class="slide-tag" style="color: var(--dark-walnut);">WHAT WE DO BEST</span>
                    <h2>CUSTOMIZATION EXPERTISE</h2>
                    
                    <div class="custom-intro-grid">
                        <div class="custom-offerings-list">
                            <div class="custom-item">
                                <div class="custom-item-icon"><i class="fas fa-layer-group"></i></div>
                                <div class="custom-item-text">
                                    <h4>Premium Fabrics</h4>
                                    <p>Access to heavyweight French terry (400-600GSM), premium ring-spun cotton, and custom milled textiles.</p>
                                </div>
                            </div>
                            <div class="custom-item">
                                <div class="custom-item-icon"><i class="fas fa-magic"></i></div>
                                <div class="custom-item-text">
                                    <h4>Distressing & Washes</h4>
                                    <p>Enzyme washes, acid washes, pigment dyes, and handcrafted distressing for authentic vintage wear.</p>
                                </div>
                            </div>
                            <div class="custom-item">
                                <div class="custom-item-icon"><i class="fas fa-gem"></i></div>
                                <div class="custom-item-text">
                                    <h4>Advanced Printing</h4>
                                    <p>High-density puff print, CMYK screen printing, sublimation, and direct-to-garment (DTG) execution.</p>
                                </div>
                            </div>
                            <div class="custom-item">
                                <div class="custom-item-icon"><i class="fas fa-star"></i></div>
                                <div class="custom-item-text">
                                    <h4>Embellishments</h4>
                                    <p>Custom woven labels, chenille patches, 3D embroidery, hotfix rhinestones, and metal hardware detailing.</p>
                                </div>
                            </div>
                        </div>
                        <div class="custom-side-image">
                            <img src="assets/banner_4.png" alt="Customization Expertise">
                            <div class="custom-side-badge">
                                <span class="badge-number">100%</span>
                                <span class="badge-text">Custom Made</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Payment Methods -->
            <section class="section-padding payment-section animate-on-scroll">
                <div class="container">
                    <h2 class="text-center-h2" style="text-align: center; margin-bottom: 1.5rem;">SECURE PAYMENTS</h2>
                    <p style="text-align: center; max-width: 600px; margin: 0 auto 0 auto; color: var(--gray);">
                        We offer flexible and secure transaction methods to accommodate international brands.
                    </p>
                    
                    <div class="payment-grid">
                        <div class="payment-card">
                            <div class="payment-icon-wrap"><i class="fas fa-university"></i></div>
                            <h4>Wire Transfer (T/T)</h4>
                            <p>Direct bank transfers for bulk manufacturing orders with low transaction fees.</p>
                        </div>
                        <div class="payment-card">
                            <div class="payment-icon-wrap"><i class="fab fa-cc-stripe"></i></div>
                            <h4>Credit Card</h4>
                            <p>Fast processing for sample orders and smaller batches via secure payment links.</p>
                        </div>
                        <div class="payment-card">
                            <div class="payment-icon-wrap"><i class="fab fa-paypal"></i></div>
                            <h4>PayPal</h4>
                            <p>Buyer protection and immediate clearance for rapid sample development.</p>
                        </div>
                        <div class="payment-card">
                            <div class="payment-icon-wrap"><i class="fas fa-file-invoice-dollar"></i></div>
                            <h4>Letter of Credit (L/C)</h4>
                            <p>Available for large scale, high-volume container shipments upon agreement.</p>
                        </div>
                    </div>
                    
                    <div class="payment-note">
                        <i class="fas fa-shield-alt"></i>
                        <p><strong>Standard Payment Terms:</strong> For bulk production, we typically require a 50% deposit before fabric cutting and the remaining 50% balance prior to final dispatch. All transactions are securely invoiced.</p>
                    </div>
                </div>
            </section>
            
            <section class="brand-promise-banner">
                <div class="container">
                    <p class="brand-promise-text">"WE DON'T JUST MANUFACTURE CLOTHING; WE ENGINEER THE STREETWEAR AESTHETIC."</p>
                    <p class="brand-promise-sub">- INGENIOUS INDUSTRIES TEAM</p>
                </div>
            </section>
        `;
    },

    /* ==========================================================================
       VIEW: PRODUCT CATALOG PAGE
       ========================================================================== */
    renderProducts: function (queryParams = {}) {
        const container = document.getElementById("app-content");

        // Set filters from query parameters if any
        if (queryParams.category) {
            this.state.filters.category = queryParams.category;
        } else {
            this.state.filters.category = "";
        }

        // Retrieve all unique attributes for the filter sidebar
        const allAttributes = new Set();
        PRODUCTS.forEach(p => p.attributes.forEach(attr => allAttributes.add(attr)));
        const sortedAttributes = Array.from(allAttributes).sort();

        container.innerHTML = `
            <div class="container section-padding" style="padding-top: 3rem;">
                <span class="slide-tag animate-on-scroll" style="color: var(--dark-walnut);">CATALOG DIRECTORY</span>
                <h1>OUR PRODUCT CATALOG</h1>

                <div class="catalog-layout">
                    <!-- Filters Sidebar -->
                    <aside class="filters-sidebar">
                        <div class="filter-group">
                            <h4 class="filter-title">Categories</h4>
                            <div class="filter-list">
                                <label class="filter-checkbox-label">
                                    <input type="radio" name="cat-filter" value="" class="filter-radio" ${this.state.filters.category === "" ? "checked" : ""}> All Products
                                </label>
                                <label class="filter-checkbox-label">
                                    <input type="radio" name="cat-filter" value="t-shirts" class="filter-radio" ${this.state.filters.category === "t-shirts" ? "checked" : ""}> T-shirts
                                </label>
                                <label class="filter-checkbox-label">
                                    <input type="radio" name="cat-filter" value="hoodies" class="filter-radio" ${this.state.filters.category === "hoodies" ? "checked" : ""}> Hoodies
                                </label>
                                <label class="filter-checkbox-label">
                                    <input type="radio" name="cat-filter" value="shorts" class="filter-radio" ${this.state.filters.category === "shorts" ? "checked" : ""}> Shorts
                                </label>
                                <label class="filter-checkbox-label">
                                    <input type="radio" name="cat-filter" value="tracksuits" class="filter-radio" ${this.state.filters.category === "tracksuits" ? "checked" : ""}> Tracksuits
                                </label>
                                <label class="filter-checkbox-label">
                                    <input type="radio" name="cat-filter" value="sweatshirts" class="filter-radio" ${this.state.filters.category === "sweatshirts" ? "checked" : ""}> Sweatshirts
                                </label>
                                <label class="filter-checkbox-label">
                                    <input type="radio" name="cat-filter" value="jackets" class="filter-radio" ${this.state.filters.category === "jackets" ? "checked" : ""}> Jackets
                                </label>
                            </div>
                        </div>

                        <!-- Garment Attributes filter removed per request -->
                    </aside>

                    <!-- Catalog Grid Content -->
                    <div class="catalog-content">
                        <!-- Active Filters Display -->
                        <div class="active-filters-row" id="active-filters-container"></div>

                        <!-- Content Header -->
                        <div class="catalog-content-header">
                            <span class="product-count" id="product-count-display">Showing 0 products</span>
                            <div class="catalog-sort">
                                <label style="font-size: 0.75rem; font-weight: 700; margin-right: 0.5rem; text-transform: uppercase;">Sort By</label>
                                <select id="sort-select">
                                    <option value="name-asc">Alphabetical (A-Z)</option>
                                    <option value="name-desc">Alphabetical (Z-A)</option>
                                </select>
                            </div>
                        </div>

                        <!-- Grid View -->
                        <div class="products-grid" id="catalog-grid">
                            <!-- Products injected by JS -->
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.bindCatalogEvents();
        this.updateCatalogView();
    },

    // Bind filters and sorting events
    bindCatalogEvents: function () {
        const catRadios = document.querySelectorAll('input[name="cat-filter"]');
        const sortSelect = document.getElementById("sort-select");

        // Category changes
        catRadios.forEach(radio => {
            radio.addEventListener("change", (e) => {
                this.state.filters.category = e.target.value;
                this.updateCatalogView();
            });
        });

        // Garment attribute radios removed from UI; no handlers needed.

        // Sorting changes
        sortSelect.addEventListener("change", () => {
            this.updateCatalogView();
        });

        // Attribute-pill click behavior removed (attributes not present on products page)
    },

    // Perform filter + sort logic and render catalog
    updateCatalogView: function () {
        const grid = document.getElementById("catalog-grid");
        const countDisplay = document.getElementById("product-count-display");
        const tagsContainer = document.getElementById("active-filters-container");

        // 1. Filtering
        let filtered = PRODUCTS.filter(product => {
            // Category filter
            if (this.state.filters.category && product.category !== this.state.filters.category) {
                return false;
            }
            // Attributes filter removed from product page filtering
            return true;
        });

        // 2. Sorting
        const sortVal = document.getElementById("sort-select").value;
        if (sortVal === "name-asc") {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortVal === "name-desc") {
            filtered.sort((a, b) => b.name.localeCompare(a.name));
        }

        // 3. Render tags for active filters
        tagsContainer.innerHTML = "";
        let hasFilters = false;

        if (this.state.filters.category) {
            hasFilters = true;
            tagsContainer.innerHTML += `
                <span class="active-filter-tag">
                    Category: ${this.state.filters.category}
                    <button onclick="App.clearCategoryFilter()"><i class="fas fa-times"></i></button>
                </span>
            `;
        }

        // Attribute tags removed from active filters display

        if (hasFilters) {
            tagsContainer.innerHTML += `
                <button class="reset-filters-btn" onclick="App.resetAllFilters()">Reset All</button>
            `;
        }

        // 4. Update count display
        countDisplay.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

        // 5. Render grid items
        if (filtered.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; padding: 4rem; text-align: center; color: var(--gray); border: 1px dashed var(--light-gray);">
                    <i class="fas fa-info-circle" style="font-size: 2.5rem; color: var(--light-gray); margin-bottom: 1rem; display: block;"></i>
                    <h4>NO PRODUCTS MATCHED</h4>
                    <p style="font-size: 0.85rem; margin-top: 0.5rem;">Try relaxing your filter combinations or selecting another category.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filtered.map(product => {
            // Apply main color Dark Walnut if category is Hoodies/Shorts, else Dry Sage (for aesthetic rotation)
            let mColor = "#CCC9A1"; // default Dry Sage
            let aColor = "#4C230A"; // default Dark Walnut
            if (product.category === "hoodies" || product.category === "tracksuits" || product.id.includes("walnut")) {
                mColor = "#4C230A";
                aColor = "#CCC9A1";
            }

            const svgPath = generateGarmentSVG(product.category, product.attributes, mColor, aColor);
            const productImage = product.image ? product.image : svgPath;

            return `
                <div class="product-card">
                    <a href="#product-detail?id=${product.id}" class="product-card-link"></a>
                    <div class="product-img-box">
                        <img src="${productImage}" alt="${product.name}">
                        <div class="product-badges">
                            ${product.attributes.slice(0, 2).map(attr => `<span class="badge-tag badge-sage">${attr}</span>`).join("")}
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h3 class="product-title-h">${product.name}</h3>
                            <div class="product-attributes-preview">
                            ${product.attributes.map(attr => `<span class="attr-preview-pill" data-category="${product.category}" data-attr="${attr}">${attr}</span>`).join("")}
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    },

    // helper functions called by onclick triggers
    clearCategoryFilter: function () {
        this.state.filters.category = "";
        const radioAll = document.querySelector('input[name="cat-filter"][value=""]');
        if (radioAll) radioAll.checked = true;
        this.updateCatalogView();
    },

    clearAttributeFilter: function (attr) {
        this.state.filters.attributes = this.state.filters.attributes.filter(a => a !== attr);
        const checkbox = document.querySelector(`#attribute-filters-list input[value="${attr}"]`);
        if (checkbox) checkbox.checked = false;
        this.updateCatalogView();
    },

    resetAllFilters: function () {
        this.state.filters.category = "";
        this.state.filters.attributes = [];

        const radioAll = document.querySelector('input[name="cat-filter"][value=""]');
        if (radioAll) radioAll.checked = true;
        // Attribute checkboxes removed from UI; nothing to clear here.

        this.updateCatalogView();
    },

    /* ==========================================================================
       VIEW: PRODUCT DETAIL PAGE
       ========================================================================== */
    renderProductDetail: function (id) {
        const container = document.getElementById("app-content");

        const product = PRODUCTS.find(p => p.id === id);
        if (!product) {
            container.innerHTML = `
                <div class="container section-padding" style="text-align: center;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: var(--dark-walnut); margin-bottom: 1.5rem;"></i>
                    <h2>PRODUCT NOT FOUND</h2>
                    <p>The product you are looking for does not exist or has been removed from our catalog.</p>
                    <a href="#products" class="btn-primary" style="margin-top: 1rem;">Back to Catalog</a>
                </div>
            `;
            return;
        }

        // Color rotation for details page SVG
        let mColor = "#CCC9A1";
        let aColor = "#4C230A";
        if (product.category === "hoodies" || product.category === "tracksuits") {
            mColor = "#4C230A";
            aColor = "#CCC9A1";
        }

        // Generate SVG
        const images = product.images;
        const productImage = images[0];

        // WhatsApp direct message link
        const waUrl = "https://wa.me/message/LEML5QGRO7MDN1";

        container.innerHTML = `
            <div class="container section-padding" style="padding-top: 3rem;">
                <!-- Breadcrumbs -->
                <div style="font-size: 0.8rem; font-weight: 600; text-transform: uppercase; margin-bottom: 2rem; color: var(--gray);">
                    <a href="#home">Home</a> &nbsp;/&nbsp; 
                    <a href="#products">Products</a> &nbsp;/&nbsp; 
                    <a href="#products?category=${product.category}">${product.category}</a> &nbsp;/&nbsp; 
                    <span style="color: var(--black);">${product.name}</span>
                </div>

                <div class="product-detail-layout">
                    <!-- Left: Gallery -->
                    <div class="product-gallery-box">
                        <div class="main-image-container">
                            <img src="${productImage}" id="main-product-image" alt="${product.name}">
                        </div>
                        <div class="gallery-thumbs">
                            ${images.map((imgSrc, index) => `
                                <div class="thumb-item ${index === 0 ? 'active' : ''}" onclick="App.changeDetailImage('${imgSrc}', this)">
                                    <img src="${imgSrc}" alt="View ${index + 1}">
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Right: Info Panel -->
                    <div class="product-detail-info">
                        <span class="detail-category">${product.category}</span>
                        <h1 class="detail-title">${product.name}</h1>
                        
                        <p class="detail-description">${product.description}</p>
                        
                        <h4 class="specs-heading">Garment Attributes</h4>
                        <div class="attributes-list">
                            ${product.attributes.map(attr => `<span class="attribute-tag">${attr}</span>`).join("")}
                        </div>

                        <h4 class="specs-heading">Technical Specifications</h4>
                        <table class="product-specs-table">
                            <tr>
                                <td class="label">Fabric Composition</td>
                                <td class="val">${product.specs.fabric}</td>
                            </tr>
                            <tr>
                                <td class="label">Fabric Weight</td>
                                <td class="val">${product.specs.weight}</td>
                            </tr>
                            <tr>
                                <td class="label">Garment Silhouette</td>
                                <td class="val">${product.specs.fit}</td>
                            </tr>
                            <tr>
                                <td class="label">Wash / Treatment</td>
                                <td class="val">${product.specs.wash}</td>
                            </tr>
                            <tr>
                                <td class="label">Production Origin</td>
                                <td class="val">Sialkot, Punjab, Pakistan</td>
                            </tr>
                        </table>

                        <!-- Action Box (Direct enquiry via WhatsApp) -->
                        <div class="enquiry-box">
                            <h4>WHOLESALE ENQUIRY</h4>
                            <p>This is a product catalog website. Pricing is dependent on volume. Click below to discuss custom manufacturing, color options, and bulk pricing with our Sialkot factory team.</p>
                            <a href="${waUrl}" target="_blank" class="whatsapp-btn">
                                <i class="fab fa-whatsapp"></i> Enquire on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // Gallery thumbnail click handler
    changeDetailImage: function (src, element) {
        document.getElementById("main-product-image").src = src;
        document.querySelectorAll(".thumb-item").forEach(item => item.classList.remove("active"));
        element.classList.add("active");
    },

    /* ==========================================================================
       VIEW: CONTACT US PAGE
       ========================================================================== */
    renderContact: function () {
        const container = document.getElementById("app-content");
        container.innerHTML = `
            <section class="about-hero" style="background-color: var(--off-white-textured);">
                <div class="container">
                    <span class="slide-tag" style="color: var(--dark-walnut);">GET IN TOUCH</span>
                    <h1 style="font-size: clamp(2.2rem, 4.5vw, 3.8rem);">CONTACT INGENIOUS INDUSTRIES</h1>
                </div>
            </section>

            <section class="section-padding">
                <div class="container">
                    <div class="contact-grid">
                        <!-- Details Panel -->
                        <div class="contact-details-card">
                            <div>
                                <h2>CONTACT CHANNELS</h2>
                                <div class="contact-details-list">
                                    <div class="contact-item-box">
                                        <div class="contact-item-icon"><i class="fab fa-whatsapp"></i></div>
                                        <div class="contact-item-text">
                                            <h4>WhatsApp Business</h4>
                                            <p><a href="https://wa.me/92329733311" target="_blank">+92 329 733311</a></p>
                                        </div>
                                    </div>
                                    <div class="contact-item-box">
                                        <div class="contact-item-icon"><i class="fas fa-envelope"></i></div>
                                        <div class="contact-item-text">
                                            <h4>General Inquiries</h4>
                                            <p><a href="mailto:info@ingeniousindustries.store">info@ingeniousindustries.store</a></p>
                                        </div>
                                    </div>
                                    <div class="contact-item-box">
                                        <div class="contact-item-icon"><i class="fas fa-map-marker-alt"></i></div>
                                        <div class="contact-item-text">
                                            <h4>Factory & HQ Location</h4>
                                            <p>Sialkot, Punjab, Pakistan</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="contact-footer-notes">
                                <p><strong>Wholesale Notice:</strong> We are open to customization, private label production, and custom branding tags on all catalog items. Standard MOQ applies.</p>
                            </div>
                        </div>

                        <!-- Form & Map -->
                        <div class="contact-form-section">
                            <div class="contact-form-box">
                                <h3>SEND CATALOG ENQUIRY</h3>
                                <form class="contact-form" id="contact-form-el" onsubmit="event.preventDefault(); App.handleFormSubmit();">
                                    <div class="form-group">
                                        <label class="form-label">First Name *</label>
                                        <input type="text" class="form-input" required placeholder="John">
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Last Name *</label>
                                        <input type="text" class="form-input" required placeholder="Doe">
                                    </div>
                                    <div class="form-group full-width">
                                        <label class="form-label">Email Address *</label>
                                        <input type="email" class="form-input" required placeholder="john@company.com">
                                    </div>
                                    <div class="form-group full-width">
                                        <label class="form-label">Subject *</label>
                                        <input type="text" class="form-input" required placeholder="Wholesale Catalog Customization Inquiry">
                                    </div>
                                    <div class="form-group full-width">
                                        <label class="form-label">Message *</label>
                                        <textarea class="form-textarea" required placeholder="Please write details about which streetwear products you want to customize, sizing splits, and quantities."></textarea>
                                    </div>
                                    <div class="form-group full-width" style="margin-top: 0.5rem;">
                                        <button type="submit" class="btn-primary" style="width: 100%;">Submit Form</button>
                                    </div>
                                </form>
                            </div>

                            <!-- Map Section -->
                            <div class="map-container">
                                <!-- Styled custom map of Sialkot, Punjab, Pakistan -->
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108051.81591823908!2d74.4533034988582!3d32.49721998595999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391eebf05050a257%3A0x2724cf6f1406080b!2sSialkot%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1781110000000!5m2!1sen!2s" 
                                    allowfullscreen="" 
                                    loading="lazy" 
                                    referrerpolicy="no-referrer-when-downgrade">
                                </iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // Contact Form Submission
    handleFormSubmit: function () {
        const form = document.getElementById("contact-form-el");
        if (form) {
            // Create nice toast message
            const toast = document.createElement("div");
            toast.style.position = "fixed";
            toast.style.bottom = "2rem";
            toast.style.right = "2rem";
            toast.style.backgroundColor = "var(--dark-walnut)";
            toast.style.color = "var(--white)";
            toast.style.padding = "1rem 2rem";
            toast.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
            toast.style.fontFamily = "var(--font-display)";
            toast.style.fontWeight = "700";
            toast.style.fontSize = "0.85rem";
            toast.style.borderLeft = "4px solid var(--dry-sage)";
            toast.style.zIndex = "1500";
            toast.style.textTransform = "uppercase";
            toast.style.letterSpacing = "0.05em";
            toast.innerText = "ENQUIRY SUBMITTED SUCCESSFULLY! WE WILL CONTACT YOU VIA EMAIL.";

            document.body.appendChild(toast);
            form.reset();

            setTimeout(() => {
                toast.style.opacity = "0";
                toast.style.transition = "opacity 0.5s ease";
                setTimeout(() => toast.remove(), 500);
            }, 4000);
        }
    }
};

// Start App when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    App.init();

    // Add animation styles to the head
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
        /* Page Transitions */
        #app-content.page-enter {
            animation: fadeIn 0.5s ease-in-out forwards;
        }
        #app-content.page-exit {
            animation: fadeOut 0.3s ease-out forwards;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }

        /* Scroll Animations */
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .animate-on-scroll.is-visible {
            opacity: 1;
            transform: translateY(0);
        }

        /* Card Hover Effect */
        .featured-product-card, .collection-card, .product-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .featured-product-card:hover, .collection-card:hover, .product-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.08);
        }
    `;
    document.head.appendChild(styleSheet);
});
