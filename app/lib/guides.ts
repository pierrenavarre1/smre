export type GuideSource={label:string;url:string};
export type Guide={slug:string;title:string;category:string;description:string;intro:string;updated:string;sections:{heading:string;body:string}[];sources?:GuideSource[];draft?:boolean;contentVersion?:number;heroImage?:{src:string;alt:string}};

const countySources:GuideSource[]=[
  {label:'Pottawatomie County Unified Development Regulations - current articles',url:'https://www.pottcounty.org/537/Regulations'},
  {label:'Pottawatomie County Article 4 - Subdivision Regulations',url:'https://www.pottcounty.org/DocumentCenter/View/358/Article-4-PDF'},
  {label:'Pottawatomie County Article 5 - Agricultural Zoning Districts',url:'https://www.pottcounty.org/DocumentCenter/View/7539/Article-5-PDF'},
  {label:'Pottawatomie County Planning & Zoning',url:'https://www.pottcounty.org/161/Planning-Zoning-Office'},
];

const homebuyingSources:GuideSource[]=[
  {label:'Consumer Financial Protection Bureau: Ready to Buy a Home?',url:'https://www.consumerfinance.gov/consumer-tools/mortgages/ready-to-buy-a-home/'},
  {label:'Consumer Financial Protection Bureau: Preapproval',url:'https://www.consumerfinance.gov/owning-a-home/explore/get-a-preapproval-letter/'},
  {label:'Consumer Financial Protection Bureau: Home Inspection',url:'https://www.consumerfinance.gov/owning-a-home/close/schedule-a-home-inspection/'}
];

export const guides:Guide[]=[
{
 slug:'pottawatomie-county-building-permits-zoning',
 
 
 heroImage:{src:"https://images.unsplash.com/photo-1590725121839-892b458a74fe?auto=format&fit=crop&w=2000&q=90",alt:"A residential house being built, showing the construction stage relevant to permits and building-code review"},title:'Pottawatomie County Building Permits, Zoning & Building Codes',
 category:'COUNTY REGULATIONS',
 description:'What buyers and landowners should know about permits, zoning, building codes and rural construction in Pottawatomie County.',
 updated:'Reviewed October 2026',
 intro:'One of the easiest mistakes to make with rural property is assuming that “buildable” simply means the parcel is large enough. Pottawatomie County separates zoning, permitting, sanitation, floodplain and building-code issues, and the rules can differ depending on where the property is located.',
 sections:[
  {heading:'A building permit is generally required',body:'The County says building permits are required for site-built dwellings, accessory structures, manufactured homes, moved-in homes and additions. Small storage sheds 120 square feet or less, fences, playhouses and play equipment are listed as exceptions. Agricultural structures still require a permit for floodplain and setback review, although the County says there is no fee for an agricultural structure on 40 acres or more.'},
  {heading:'Acreage does not automatically make a homesite buildable',body:'For A1 agricultural property, the County generally describes 3 acres as the minimum when rural water service is available and 5 acres when an individual well and private septic are used. The final determination depends on water availability and sanitary disposal. A parcel can therefore meet a headline acreage threshold and still have a problem with its proposed homesite.'},
  {heading:'Building codes are location-specific',body:'Pottawatomie County’s current FAQ states that, outside the Blue Township Sewer District, the County has not adopted general building codes other than ADA requirements for commercial buildings. The Blue Township/Green Valley area is subject to building codes and inspections. This is different from zoning and permit requirements, which still apply more broadly.'},
  {heading:'Zoning and private restrictions are separate questions',body:'A property can satisfy County zoning requirements and still be subject to private restrictive covenants. The County notes that covenants can impose requirements such as minimum house size, architectural controls or livestock restrictions. Those restrictions are generally enforced privately rather than by the County.'},
  {heading:'Check access, water, wastewater and floodplain before you buy',body:'For a proposed home, verify road access and any required county-road entrance, water service, septic or sewer feasibility, floodplain status, setbacks and easements before treating the land as a homesite. These are separate questions and solving one does not automatically solve the others.'},
  {heading:'The safest approach before buying',body:'Give Planning and Zoning the parcel information and proposed use and ask what approvals apply. Then verify water service with the applicable district and sanitary feasibility through the County’s environmental health process. If the purchase depends on a future home, make the contract and due-diligence period long enough to actually complete those checks.'}
 ],
 sources:countySources
},
{
 slug:'buying-land-pottawatomie-county',

 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Kansas%20Farmland%204891555781.jpg",alt:"Wide view of Kansas farmland and open agricultural fields"},contentVersion:3,
 title:'Buying Land in Pottawatomie County',
 category:'LAND & ACREAGE',
 description:'A practical due-diligence checklist for buying acreage, a homesite or development land in Pottawatomie County.',
 updated:'Reviewed November 2026',
 intro:'Buying land is different from buying a finished home. In Pottawatomie County, zoning, water, sanitation, road access, floodplain status and subdivision rules can all affect whether a parcel is usable for your plans.',
 sections:[
  {heading:'Start with the end use',body:'Decide what you want the property to do before you decide what it is worth. Building a home, adding a shop, keeping livestock, splitting the property, hunting or holding land for future development can create very different requirements.'},
  {heading:'Check zoning and the dwelling count',body:'Do not rely on an MLS description such as “buildable acreage.” Confirm the zoning district, permitted uses, and how many dwellings already exist within the original quarter-quarter section. In the A1 Agricultural District, the current regulations permit two non-farm dwellings per quarter-quarter section. Article 4 generally addresses residential development of more than two houses in a quarter-quarter section, but it also states that the platting requirement does not include permitted uses in the A1 and A2 districts. The article separately provides an exception from platting and the paved-road requirement for a third dwelling on an original quarter-quarter section that was zoned residential before January 1, 2012. These provisions must be read together with the A1 two-dwelling limit. A third non-farm dwelling is not automatically allowed because a parcel is large enough or because a plat can be prepared. The County must determine whether the proposed use is permitted and which provisions apply.'},
  {heading:'Verify water and wastewater',body:'For A1 property, the regulations generally call for at least 3 acres where rural water service is available or 5 acres where an individual well will serve the tract. The final tract-size determination depends on water availability and sanitary disposal needs as determined by the County Sanitarian. These are starting points, not a guarantee that a proposed homesite will be approved. Confirm the actual water source and obtain the County’s determination on wastewater feasibility before closing.'},
  {heading:'Verify road access and road standards',body:'Legal access is not necessarily construction-ready access. Check road frontage, recorded easements, driveway location, county-road entrance requirements, road standards and emergency access. Where a subdivision plat is required, Article 4.5.2 requires subdivision entrances to be located on a continuously paved County road when the final plat is approved. If the road is not paved, the applicant and Board of County Commissioners must enter into a paving agreement before the preliminary plat is submitted. New subdivisions with more than two lots must also have public, paved internal roads, subject to the regulation’s stated waiver provisions. Article 4.2.2 separately provides a narrow exception from platting and the paved-road requirement for a third dwelling on an original quarter-quarter section that was zoned residential before January 1, 2012. Do not assume an existing gravel road or driveway satisfies the requirements. Ask Planning and Zoning and the County Engineer about the specific parcel and proposed access.'},
  {heading:'Check the land itself',body:'Walk the property and look at topography, drainage, floodplain, timber, ponds, utility corridors, old structures, fence condition and likely building areas. A 20-acre tract can have less practical usable ground than a smaller, better-shaped parcel.'},
  {heading:'Price the work, not just the dirt',body:'Compare the purchase price plus driveway, utility extensions, water connection, septic work, fencing, clearing, grading and outbuilding costs. Two parcels with the same price per acre can have very different total costs to make them useful.'}
 ],
 sources:countySources
},
{
 slug:'rural-water-vs-private-well',
 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Water%20well%20and%20the%20building%20with%20pumps%20for%20water%20supply.jpg",alt:"A water well and pump building used for water supply"},contentVersion:3,
 title:'Rural Water vs. Private Well in Pottawatomie County',
 category:'LAND & ACREAGE',
 description:'What buyers should investigate when rural property has rural water or a private well.',
 updated:'Reviewed November 2026',
 intro:'Water is one of the first things to investigate when buying rural property. The choice between a rural-water connection and a private well affects construction, maintenance, water quality and long-term costs.',
 sections:[
  {heading:'Rural water service',body:'A rural-water line near a property does not mean the property already has a connection or that service can be extended at a predictable cost. First confirm which district serves the parcel. Pottawatomie County has multiple rural water districts with different service boundaries, rates and procedures. For example, Rural Water District No. 4 serves central and southeast areas of Pottawatomie County, while Rural Water District No. 1 operates two systems with different water-rate structures, including one that purchases water from the City of Manhattan. Use the Kansas Rural Water Association’s district locator, then contact the district directly. Ask about benefit units, feasibility review, meter and tap charges, line extensions, connection costs, timing, and who owns and maintains the service line. For Rural Water District No. 4, the figures provided to SMRE are approximately $4,000 for a benefit unit and approximately $150 for a feasibility study. Treat these as approximate planning figures, not guaranteed current charges. The district feasibility-study charge is separate from any County health permit or septic review fee. Confirm the actual amount, payment timing and connection requirements directly with the district before relying on them.'},
  {heading:'Private wells',body:'For an existing well, investigate age, depth, production, pump equipment, pressure system and water-quality history. For vacant land, do not assume a well can be drilled simply because neighboring properties have wells. The proposed homesite still has to satisfy the County’s zoning and sanitary requirements.'},
  {heading:'Acreage requirements and water availability',body:'Pottawatomie County’s A1 regulations generally call for a minimum tract size of 3 acres if rural water service is available or 5 acres if the tract will use an individual well. The final determination is based on water availability and sanitary disposal needs as determined by the County Sanitarian. A tract meeting one of these acreage figures is not automatically approved for a home; zoning, wastewater feasibility, access, setbacks and floodplain conditions still matter.'},
  {heading:'Ask for the numbers before closing',body:'A water line visible from the road is not the same thing as a paid connection to the property. Get written or direct confirmation of service availability and estimated connection costs before relying on it in your purchase decision.'}
 ],
 sources:[...countySources,{label:'Pottawatomie County Rural Water District No. 4',url:'https://pottawatomie4.krwa.net/'},{label:'Kansas Rural Water Association - find your district',url:'https://krwa.net/damit'},{label:'Pottawatomie County Rural Water District No. 1 - service area and benefit-unit information',url:'https://ruralwaterdistrict1ptks.com/coverage-areas-benefit-unit-cost-and-water-rates'}]
},
{
 slug:'septic-systems-rural-kansas',
 
 
 heroImage:{src:"https://chongrisengineering.com/wp-content/uploads/2023/01/image_6483441-1.jpg",alt:"An excavated septic leach field with drainage chambers and pipework being installed"},contentVersion:3,
 title:'What to Know About Septic Systems in Rural Kansas',
 category:'LAND & ACREAGE',
 description:'The septic, soil and site questions to ask before buying rural property in Northeast Kansas.',
 updated:'Reviewed November 2026',
 intro:'A rural property without public sewer needs an approved wastewater solution. The important question is not simply whether a property has septic, but whether the existing or proposed system is appropriate for the site and intended use.',
 sections:[
  {heading:'Existing septic systems',body:'For an existing home, ask where the tank and lateral field are located, when the tank was last pumped, whether there are service or repair records, and whether the owner has noticed slow drains, odors, wet areas or backups. Pottawatomie County’s facility inspection policy says an inspection for a sale or refinance requires an application and generally requires the septic tank to be pumped and inspected, with a report submitted to Environmental Health. If the tank was pumped within the prior year and proof is available, the pumping requirement may be waived. A standard home inspection is not a substitute for a septic evaluation.'},
  {heading:'Vacant land and soil profile examinations',body:'For vacant land, establish wastewater feasibility before treating the parcel as a buildable homesite. The County Sanitarian evaluates the soil and site conditions and determines what may be suitable. The exact requirements depend on the parcel, proposed homesite and intended wastewater system.'},
  {heading:'Who handles the County review?',body:'Pottawatomie County lists Scott Schwinn as County Sanitarian. Buyers can contact the County Environmental Health office directly, or ask an agent at St. Mary’s Real Estate to help coordinate scheduling a soil test. A favorable soil profile is only one part of the review. Water source, setbacks, proposed system design, site layout, road access and zoning still matter.'},
  {heading:'Make the due-diligence period useful',body:'If septic feasibility is a major reason for buying the property, use the contract period to complete the actual investigation. Waiting until after closing turns a land-use question into an expensive problem.'}
 ],
 sources:[...countySources,{label:'Pottawatomie County Environmental Health - permits, inspections and County Sanitarian contact',url:'https://www.pottcounty.org/151/Environmental-Health'},{label:'K-State Research and Extension - Site and Soil Evaluation for Onsite Wastewater Systems',url:'https://bookstore.ksre.ksu.edu/pubs/site-and-soil-evaluation-for-onsite-wastewater-systems_MF2645.pdf'}]
},
{
 slug:'buying-acreage-near-st-marys',

 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/John%20Fenton%20Pratt%20Ranch%20house.jpg",alt:"A Kansas ranch house surrounded by rural property"},contentVersion:3,
 title:'Buying Acreage Near St. Marys, Kansas',
 category:'LOCAL BUYING',
 description:'A practical checklist for buyers considering homes, farms and acreage around St. Marys.',
 updated:'Reviewed November 2026',
 intro:'Acreage around St. Marys can offer more space, outbuildings and privacy, but rural property comes with a different set of questions than an in-town home.',
 sections:[
  {heading:'Decide what you actually need',body:'Start with the reason you want acreage. A buyer looking for room for a shop has different priorities than someone looking for pasture, hunting ground or a future homesite. That should drive the search instead of starting with an arbitrary number of acres.'},
  {heading:'Evaluate the homesite and the existing improvements',body:'Look at drainage, topography, driveway access, utility locations, trees, outbuildings and the practical location of a future or existing home. For an existing house, look beyond the interior: roof, foundation, heating and cooling, water supply, septic, electrical service, barns, shops, fencing, gates and drainage all affect ownership costs. Check floodplain maps, easements and setbacks before assuming every part of the property is equally usable.'},
  {heading:'Investigate rural utilities and access early',body:'Confirm rural water or private-well options, electric service, septic feasibility, internet availability and the condition of the road or driveway. Ask who maintains private roads, shared drives, gates and culverts. Rural infrastructure can be close by without being inexpensive to connect, and the responsibility for maintaining access should be clear before closing.'},
  {heading:'Budget for the property after closing',body:'Acreage can mean additional mowing, fencing, driveway maintenance, equipment and outbuilding upkeep. Include those costs when comparing rural property with homes on smaller lots.'}
 ],
 sources:countySources
},
{
 slug:'st-marys-housing-market',
 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/3716%20Springfield%20House.jpg",alt:"A residential house in Kansas"},title:'St. Marys, KS Housing Market',
 category:'LOCAL MARKET',
 description:'A current, data-backed look at the St. Marys residential market, with context for what the numbers do and do not tell you.',
 updated:'Market snapshot: August 2026',
 intro:'St. Marys is a small residential market, so a handful of sales can move the statistics dramatically. The best way to read the market is to combine recent closed sales, current competition, days on market and the condition of the individual property.',
 sections:[
  {heading:'The latest public snapshot',body:'Redfin reported a median sale price of $337,227 for St. Marys over the three months ending August 2026, up 31.7% from the same period a year earlier. The same report showed 4 homes sold in August and a median 39 days on market. Because the number of monthly sales is very small, the 31.7% change should not be treated as evidence that every St. Marys home gained 31.7% in value.'},
  {heading:'The county-wide picture is steadier',body:'Pottawatomie County’s 2026 annual market study says residential property across the county showed a 3% to 7% increase range for the 2026 assessment year, based on the market as of January 1, 2026. County assessment trends are not the same thing as a listing CMA, but they provide useful context for the broader market.'},
  {heading:'Why a St. Marys average can be misleading',body:'A ranch on a finished basement, a small bungalow needing work, a newer home and acreage with outbuildings can all sell in the same small market. Mix those properties together and the median becomes a poor substitute for valuing a specific house.'},
  {heading:'What actually matters when pricing a home',body:'A useful pricing analysis should look first at the most comparable closed sales, then current competition and properties that went under contract. Adjustments should consider location, size, condition, updates, basement finish, garage, lot, outbuildings and other features that buyers in this market actually pay for.'},
  {heading:'If you are thinking about selling',body:'A good first step is a no-pressure home evaluation. We can look at the property, identify the most relevant comparable sales, review the competition and discuss what is worth doing before listing versus what is better left alone. That gives you a realistic price range and a plan instead of a generic online estimate.'}
 ],
 sources:[
  {label:'Redfin St. Marys market data',url:'https://www.redfin.com/city/16028/KS/St-Marys/housing-market'},
  {label:'Pottawatomie County 2026 market study',url:'https://www.pottcounty.org/598/Annual-Market-Study-Results'}
 ]
},
{
 slug:'wamego-housing-market',
 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/624%20Pierre%20St%20Manhattan%20KS.jpg",alt:"A residential property in Manhattan, Kansas, representing the nearby regional housing market"},title:'Wamego, KS Housing Market',
 category:'LOCAL MARKET',
 description:'A current public-data snapshot of the Wamego housing market and what local buyers and sellers should take from it.',
 updated:'Market snapshot: August 2026',
 intro:'Wamego has enough sales to produce more useful statistics than some smaller nearby markets, but different data providers measure different things. The important part is understanding what each number actually represents.',
 sections:[
  {heading:'Recent sale data',body:'Redfin reported a median sale price of $249,835 for Wamego over the three months ending August 2026, down 1.0% year over year. It reported 19 homes sold in August and a median 19 days on market. Those figures describe recent closed sales, not the value of every home currently for sale.'},
  {heading:'Another useful public benchmark',body:'Zillow reported a typical Wamego home value of $302,421 as of August 31, 2026, up 5.0% year over year. Zillow also showed 29 homes for sale and a median list price of $337,483 at the end of August. Zillow’s home-value index is different from Redfin’s closed-sale median, so the numbers should not be mixed together as though they measure the same thing.'},
  {heading:'Why the numbers differ',body:'Closed-sale medians depend on what actually sold during a particular period. Automated home-value indexes model property values across a broader set of homes. Asking prices measure seller expectations. None of those numbers is a substitute for a property-specific CMA.'},
  {heading:'What sellers should watch',body:'For a Wamego seller, the most useful comparison is usually a small set of genuinely similar closed sales plus the homes buyers can choose from today. New construction, neighborhood, lot size, basement finish, garage and condition can create meaningful differences in value.'},
  {heading:'Thinking about selling?',body:'A home evaluation with an agent can turn the broad market numbers into something useful for your property. We can review the house, identify the best comparable sales, look at current competition and discuss a realistic pricing range and preparation plan.'}
 ],
 sources:[
  {label:'Redfin Wamego market data',url:'https://www.redfin.com/city/19096/KS/Wamego/housing-market'},
  {label:'Zillow Wamego market data',url:'https://www.zillow.com/home-values/41551/wamego-ks/'}
 ]
},
{
 slug:'buying-home-between-topeka-and-manhattan',
 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Home%20inspection%20-%20DPLA%20-%20b14c6021880d517379c3909b81ff6599.jpg",alt:"A couple inspecting the interior of a house"},title:'Buying a Home Between Topeka and Manhattan',
 category:'LOCAL BUYING',
 description:'How to approach a home search across St. Marys, Wamego, Topeka, Manhattan and the communities between them.',
 updated:'Reviewed October 2026',
 intro:'The Topeka-Manhattan corridor gives buyers more options than a single-city search, but commute time, services and community differences can quickly change what makes a property a good fit.',
 sections:[
  {heading:'Start with your actual weekly driving',body:'Map the places you regularly need to reach rather than choosing a town based only on its distance from Topeka or Manhattan. Work schedules, school routes and road access can make a meaningful difference.'},
  {heading:'Compare communities, not just houses',body:'Consider schools, shopping, healthcare, recreation, internet availability and the type of housing available in each community. A slightly different location may give you a better overall fit even if the house itself is similar.'},
  {heading:'Acreage changes the analysis',body:'Outside city limits, add zoning, water, septic, road access, floodplain and easement questions to the normal home-buying checklist. A house on five acres should not be evaluated like a house on a serviced city lot.'},
  {heading:'Use a focused search',body:'Start with the areas that work for your daily life, then compare homes within those areas. A local agent can also help you understand which properties are actually comparable rather than simply nearby on a map.'}
 ]
},
{
 slug:'selling-home-st-marys',
 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Allen%20House%20-%2054098662201.jpg",alt:"A professionally photographed residential home exterior"},contentVersion:3,
 title:'Selling a Home in St. Marys',
 category:'LOCAL SELLING',
 description:'A practical guide to evaluating, preparing, pricing and marketing a home for sale in St. Marys.',
 updated:'Reviewed November 2026',
 intro:'Selling a home in a smaller local market is not about copying a national checklist. The goal is to understand what buyers are choosing between, price the property appropriately and spend your preparation budget where it is most likely to help.',
 sections:[
  {heading:'Start with a home evaluation, not a list price',body:'Before deciding what to list for, have an agent walk through the property. A useful evaluation should consider condition, updates, layout, lot, basement, garage, outbuildings and any features that are unusual for the local market. The agent should then compare the property with recent closed sales and current competition.'},
  {heading:'A CMA should answer more than “what is my house worth?”',body:'You should come away with a realistic range, the strongest comparable sales, the current competing listings, the properties that failed to sell or took longer, and an explanation of how the agent adjusted for differences. If the value depends on repairs or updates, those should be discussed separately from the market value of the house as-is.'},
  {heading:'Prepare the home before it goes on the market',body:'Start with the basics: clean thoroughly, reduce clutter, address obvious maintenance, replace burned-out bulbs, clean windows, tidy landscaping and make the entry inviting. Take care of active leaks, safety issues and known defects. You do not need to remodel every room. Before spending money on major updates, compare the likely cost with what buyers in this price range expect and what similar homes offer.'},
  {heading:'Price for the buyers you actually need',body:'The right price is not necessarily the highest number someone can imagine. Overpricing can reduce early activity and force a later price reduction. Underpricing can leave money on the table. The goal is a price supported by the evidence and appropriate for the property’s likely buyer pool.'},
  {heading:'Prepare the details buyers will ask about',body:'Gather information about age and condition of the roof, HVAC, water heater, appliances, septic or sewer, well or rural-water service, major improvements, permits, warranties, utility costs and any leases or service agreements. For rural properties, organize information about acreage, boundaries, access, outbuildings, fencing, water sources and any known restrictions. Accurate details help buyers make informed decisions and reduce avoidable surprises during the contract period.'},
  {heading:'Build a net-proceeds estimate',body:'The sale price is not the amount you take home. Before listing, estimate commissions or other compensation, title and closing costs, taxes and prorations, loan payoff, negotiated concessions and any agreed repair costs. A net sheet lets you compare different pricing strategies using the number that actually matters to you.'},
  {heading:'A good first step is simple',body:'If you are considering selling, schedule a home evaluation before you decide whether to list. We can look at the property, review the relevant sales and competition, identify what is worth addressing and give you a realistic range without requiring you to commit to putting the house on the market.'}
 ],
 sources:[
  {label:'NAR 2025 Profile of Home Buyers and Sellers',url:'https://www.nar.realtor/news/real-estate-news/nar-2025-profile-of-home-buyers-sellers-reveals-market-extremes'},
  {label:'Kansas real estate licensee duties, 2026 statutes',url:'https://www.kslegislature.gov/b2025_26/laws/058_000_0000_chapter/058_030_0000_article/058_030_0106_section/058_030_0106_k'}
 ]
},
{
 slug:'first-time-home-buyer-northeast-kansas',
 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Living%20Room%20-%20House.jpg",alt:"A bright living room inside a residential home"},contentVersion:3,
 title:'Buying Your First Home in Northeast Kansas',
 category:'LOCAL BUYING',
 description:'A practical starting point for first-time buyers shopping in St. Marys, Wamego, Topeka, Manhattan and nearby communities.',
 updated:'Reviewed November 2026',
 intro:'Buying your first home gets easier when you separate the decisions. First establish a comfortable budget, then get financing lined up, then choose the areas and property types that fit your life.',
 sections:[
  {heading:'Set a comfortable payment, not just a maximum approval',body:'A lender’s preapproval tells you what you may be able to borrow. It does not tell you what monthly payment will feel comfortable after property taxes, insurance, utilities, maintenance, association dues and other obligations. Build your own budget before choosing a price range. Also plan for cash needed for inspections, appraisal, earnest money and closing costs.'},
  {heading:'Get preapproved and compare lenders',body:'A preapproval can help you shop realistically and show sellers that you are prepared to buy. The CFPB recommends comparing loan offers, not just choosing a lender based on the preapproval letter. Ask about the interest rate, lender fees, points, mortgage insurance and estimated cash to close.'},
  {heading:'Look at the whole property',body:'The purchase price is only part of the decision. Consider condition, taxes, insurance, utilities, future maintenance and the cost of improvements. A cheaper older home can require more cash after closing than a higher-priced house in better condition.'},
  {heading:'Do the inspection and understand the appraisal',body:'An inspection is for evaluating the physical condition of the property. An appraisal is a valuation used by the lender. They are different processes, and a problem found during an inspection does not automatically mean the appraised value will change.'},
  {heading:'Look into Kansas assistance programs',body:'The Kansas Housing Resources Corporation currently offers a First Time Homebuyer program for eligible buyers through participating lenders. The program can provide down-payment and closing-cost assistance, subject to income, location, purchase and program requirements. Check the current program rules rather than relying on an old grant amount or social-media post.'},
  {heading:'Use your agent for the local part',body:'A lender handles financing, but an agent can help you compare neighborhoods, properties, condition, taxes, rural utility questions, contract terms and the local resale market. Especially in smaller communities, that local context can matter as much as the online search results.'}
 ],
 sources:[...homebuyingSources,{label:'Kansas Housing Resources Corporation First Time Homebuyer',url:'https://kshousingcorp.org/homeownership/first-time-homebuyer/'}]
},
{
 slug:'buying-land-northeast-kansas',
 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/NRCSKS02042%20-%20Kansas%20%284265%29%28NRCS%20Photo%20Gallery%29.jpg",alt:"Kansas cultivated field bordered by native prairie and riparian habitat"},contentVersion:3,
 title:'Buying Land in Northeast Kansas',
 category:'LAND & ACREAGE',
 description:'Questions to answer before buying acreage, a homesite or investment land in Northeast Kansas.',
 updated:'Reviewed November 2026',
 intro:'Land can look simple on a listing sheet, but the details that determine its usefulness are often less obvious. Investigate the intended use, zoning, water, sanitation, access, floodplain, restrictions and future development path before making an offer.',
 sections:[
  {heading:'Confirm what you can do with it',body:'Check zoning, minimum tract sizes, subdivision rules, building restrictions and recorded covenants that could affect your plans. In Pottawatomie County A1 zoning, two non-farm dwellings are permitted per quarter-quarter section. Article 4.2.2 generally addresses residential development of more than two houses in a quarter-quarter section, but states that its platting requirement does not include permitted uses in the A1 and A2 districts. It separately provides an exception from platting and the paved-road requirement for a third dwelling on an original quarter-quarter section that was zoned residential before January 1, 2012. Where a subdivision plat is required, Article 4.5.2 requires subdivision entrances to be on a continuously paved County road at final plat approval, or a paving agreement must be made before preliminary plat submission. New subdivisions with more than two lots must also have public, paved internal roads, subject to stated waiver provisions. These rules must be read with Article 5’s two non-farm dwelling limit in A1. A third dwelling is not automatically approved simply because a plat can be prepared. The County must determine whether the proposed use is permitted and which provisions apply.'},
  {heading:'Investigate utilities',body:'Determine whether the property has public or rural water, electricity, sewer or septic options. Get actual service information rather than assuming nearby infrastructure can be extended at a reasonable cost.'},
  {heading:'Separate current use from future potential',body:'A parcel can be valuable for farming, recreation or a homesite without being a good development parcel. If the price depends on future division or additional homes, verify the development path with the applicable local authority before paying for that assumption.'},
  {heading:'Understand the market for land',body:'Land value can vary dramatically with tillable ground, pasture, timber, water, improvements, road frontage, views, building sites and development potential. Price per acre is a useful comparison tool, but it is not a valuation method by itself.'}
 ],
 sources:countySources
},
{
 slug:'five-acres-pottawatomie-county',

 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Smoky%20Hills%20rangeland.jpg",alt:"Open Kansas rangeland with rolling pasture, representing the usable ground and layout of a five-acre rural parcel"},contentVersion:3,
 title:'What Does 5 Acres Actually Get You in Pottawatomie County?',
 category:'LAND & ACREAGE',
 description:'Five acres can mean very different things depending on zoning, utilities, access and the property itself.',
 updated:'Reviewed November 2026',
 intro:'Five acres sounds straightforward, but acreage alone does not tell you whether a property is a good homesite, how many structures may be possible or what development work will be required.',
 sections:[
  {heading:'Acreage is only the starting point',body:'The usable portion of a parcel may be reduced by slopes, drainage, easements, setbacks, ponds, roads or required utility areas. Pottawatomie County subdivision regulations also include a 100-foot building setback from the thread of a stream, while individual zoning districts can impose additional setbacks.'},
  {heading:'Five acres is not a universal building guarantee',body:'In A1 agricultural zoning, the County generally uses 3 acres where rural water is available and 5 acres where an individual well is used, subject to water and sanitary requirements. That means a five-acre tract may satisfy an acreage threshold while still needing separate verification of water, septic, access, floodplain and setbacks.'},
  {heading:'How many homes?',body:'In the A1 Agricultural District, two non-farm dwellings are permitted per quarter-quarter section. This limit follows the original quarter-quarter boundaries, not simply the acreage of the current parcel. Article 4.2.2 generally addresses residential development of more than two houses in a quarter-quarter section, but states that its platting requirement does not include permitted uses in the A1 and A2 districts. It separately provides an exception from platting and the paved-road requirement for a third dwelling on an original quarter-quarter section that was zoned residential before January 1, 2012. Where a subdivision plat is required, Article 4.5.2 requires subdivision entrances to be on a continuously paved County road at final plat approval, or a paving agreement must be made before preliminary plat submission. New subdivisions with more than two lots must also have public, paved internal roads, subject to stated waiver provisions. These rules must be read with Article 5’s two non-farm dwelling limit in A1. A third dwelling is not automatically allowed by platting alone. Confirm the existing dwelling count, zoning history and proposed use with County Planning and Zoning before relying on additional development potential.'},
  {heading:'Plan the entire site',body:'Before buying, sketch the likely home, driveway, septic area, outbuildings and other improvements. A parcel that looks large from the road may have fewer practical building options than expected.'}
 ],
 sources:countySources
},
{
 slug:'building-on-acreage-northeast-kansas',

 
 
 heroImage:{src:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=90",alt:"Construction workers and heavy equipment at a building site"},contentVersion:3,
 title:'Building on Acreage in Northeast Kansas',
 category:'LAND & ACREAGE',
 description:'A practical look at zoning, dwelling limits, roads, water, septic and site planning before building on rural land in Northeast Kansas.',
 updated:'Reviewed November 2026',
 intro:'Building on acreage involves more than choosing a house plan and finding a parcel with enough land. Zoning, the number of existing dwellings, water, wastewater, access, floodplain, setbacks and private restrictions can all affect what is possible. The details vary by county and zoning district, so this guide uses Pottawatomie County as a local example and encourages buyers to verify every property before purchase.',
 sections:[
  {heading:'Start with the zoning district and the intended use',body:'Confirm the parcel’s zoning and describe exactly what you want to build: a primary residence, an additional family dwelling, a caretaker dwelling, a shop, or a future split into separate lots. Different uses can have different rules. Do not assume that an agricultural zoning label means every type or number of residence is automatically permitted.'},
  {heading:'Understand the two-dwelling rule in A1',body:'Pottawatomie County Article 5, Section 5.1.5(c), states that two non-farm dwellings are permitted for each quarter-quarter section in the A1 Agricultural District. A quarter-quarter is one of the four 40-acre quarters of a section, as defined in the regulation. This is a dwelling-count rule tied to the original land division, not simply the acreage of the current parcel. Existing houses elsewhere in that original quarter-quarter can affect the count. The two-dwelling limit is specifically for non-farm dwellings. Main farm-family and qualifying farm-employee dwellings on an operating farm are addressed separately in the regulations and should not be assumed to count the same way.'},
  {heading:'A third dwelling is not automatically allowed',body:'Article 4 generally addresses residential development involving more than two houses in a quarter-quarter section, but it also states that the platting requirement does not include permitted uses in the A1 and A2 districts. It separately provides an exception from platting and the paved-road requirement for a third dwelling on an original quarter-quarter section that was zoned residential before January 1, 2012. These provisions must be read together with Article 5’s two non-farm dwelling limit in A1. Do not assume that a third house is permitted just because a plat can be prepared or the parcel is large enough. The County must determine how the zoning and subdivision provisions apply to the particular parcel.'},
  {heading:'Road requirements can change the economics',body:'Where a subdivision plat is required, Article 4.5.2 requires subdivision entrances to be located on a continuously paved County road when the final plat is approved. If the road is not paved, the applicant and Board of County Commissioners must enter into a paving agreement before the preliminary plat is submitted. New subdivisions with more than two lots must also have public, paved internal roads, subject to the regulation’s stated waiver provisions. A gravel road or an existing driveway should not be assumed to meet the County’s standard. Ask Planning and Zoning and the County Engineer before purchasing land for a multi-home plan.'},
  {heading:'Water and septic affect the homesite',body:'In A1, the regulations generally call for a minimum tract size of 3 acres when rural water is available or 5 acres when an individual well will serve the tract. The final tract-size determination depends on water availability and sanitary disposal needs as determined by the County Sanitarian. A soil profile examination, water feasibility and site layout should be considered early, not after a house location has been selected.'},
  {heading:'Check the site before choosing the building location',body:'Review floodplain, drainage, topography, stream and pond setbacks, easements, utility locations, driveway access, road entrances and private covenants. A parcel may contain a limited number of practical building areas even when it has substantial acreage. Have the proposed homesite reviewed rather than relying only on the parcel boundary or an online map.'},
  {heading:'Who should you contact?',body:'For Pottawatomie County property, start with the Planning and Zoning Office and the County Sanitarian. Provide the parcel number, legal description, zoning, existing dwelling locations and a clear description of the proposed project. An agent at St. Mary’s Real Estate can help you identify the property-specific questions and coordinate the next steps, but the County makes the official zoning and development determinations.'}
 ],
 sources:countySources
},
{
 slug:'home-selling-process-step-by-step',
 
 
 heroImage:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/Family-room-700.jpg",alt:"A staged family room prepared for a home to be shown to buyers"},contentVersion:3,
 title:'Understanding the Home-Selling Process',
 category:'LOCAL SELLING',
 description:'A step-by-step explanation of preparing, listing, negotiating and closing on a home in Northeast Kansas.',
 updated:'Reviewed November 2026',
 intro:'Selling a home involves a series of decisions and deadlines. Knowing what happens before the listing, while the home is on the market and after an offer is accepted can make the process easier to manage.',
 sections:[
  {heading:'1. Review the property and decide on a plan',body:'Start with a conversation about your goals, timing and the property itself. Review recent comparable sales and current competition, identify items that may need attention, and discuss a realistic pricing range. A good plan should reflect the condition and location of the home, not just a broad online estimate.'},
  {heading:'2. Prepare the home and listing information',body:'Complete agreed-upon cleaning, repairs and presentation work. Gather information about improvements, mechanical systems, utilities, property features, fixtures and any known issues. The listing should accurately describe the property and include clear photographs and useful details.'},
  {heading:'3. Set the asking price and go to market',body:'The asking price should be supported by comparable sales and current competition. Once the listing is ready, it is entered into the applicable MLS and marketed to prospective buyers. Your agent should explain how showings are arranged, how feedback is handled and how updates will be communicated.'},
  {heading:'4. Review offers carefully',body:'Compare more than the purchase price. Review financing type, earnest money, inspection terms, appraisal provisions, closing date, requested concessions, included items and any other contingencies. A higher offer may not be the strongest offer if it carries greater uncertainty or costs.'},
  {heading:'5. Work through the contract deadlines',body:'After acceptance, the buyer may have inspection, financing, appraisal, title and other deadlines. The parties may negotiate repairs or concessions, depending on the contract. Keep track of dates and respond promptly. If a buyer requests repairs, consider the nature of the issue, the contract language, cost and effect on closing rather than agreeing automatically.'},
  {heading:'6. Prepare for closing',body:'The title company coordinates title work, payoff information, closing documents and settlement figures. Review the estimated seller proceeds, confirm agreed repairs or concessions, arrange utilities and move-out plans, and follow the contract requirements for possession and delivery of the property.'},
  {heading:'7. Sign, close and transfer possession',body:'At closing, the documents are signed, funds are disbursed when all requirements are met, and the transaction is completed. Possession is governed by the contract, not simply by the time documents are signed. Make sure keys, garage remotes, access codes and any agreed items are handled as specified.'},
  {heading:'Keep communication open',body:'Every transaction is different. Inspection findings, appraisal results, title issues, lender requirements and timing can affect the schedule. Your agent should explain what is happening, what decisions are needed and which deadlines matter. For questions about a particular contract, rely on the written agreement and qualified legal or tax advice when needed.'}
 ],
 sources:[
  {label:'Kansas Real Estate Commission - consumer information',url:'https://www.krec.ks.gov/'},
  {label:'Consumer Financial Protection Bureau - closing on a home',url:'https://www.consumerfinance.gov/owning-a-home/close/'}
 ]
},

];

export function getGuide(slug:string){return guides.find(g=>g.slug===slug);}
export {countySources};
