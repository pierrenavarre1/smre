export type GuideSource={label:string;url:string};
export type Guide={slug:string;title:string;category:string;description:string;intro:string;updated:string;sections:{heading:string;body:string}[];sources?:GuideSource[];draft?:boolean;contentVersion?:number;heroImageVersion?:number;heroImage?:{src:string;alt:string}};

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
 contentVersion:4,
 
 
 heroImage:{src:"/images/guides/pottawatomie-county-building-permits-zoning-codes.png",alt:"A St. Mary’s Real Estate sign outside a residential property, illustrating local permits and property regulations"},heroImageVersion:1,title:'Pottawatomie County Building Permits, Zoning & Building Codes',
 category:'COUNTY REGULATIONS',
 description:'What buyers and landowners should know about permits, zoning, building codes and rural construction in Pottawatomie County.',
 updated:'Editorially revised December 2026',
 intro:"Buying or building on rural property takes more than finding enough acres. In Pottawatomie County, zoning, permits, water, wastewater, access and floodplain rules are separate pieces of the approval process. Checking them early can prevent an otherwise attractive property from becoming an expensive surprise.",
 sections:[
  {heading:"Start with the permit requirements",body:"Pottawatomie County generally requires building permits for site-built homes, accessory structures, manufactured or moved-in homes, and additions. The County lists limited exceptions, including certain small sheds, fences and play equipment. Agricultural buildings may still need review for floodplain and setback compliance even when no permit fee applies. Confirm the current requirements for the specific structure before work begins."},
  {heading:"Understand zoning before choosing a homesite",body:"A parcel's zoning determines which uses and structures may be allowed. In the A1 Agricultural District, the County generally uses a minimum tract size of 3 acres when rural water is available and 5 acres when an individual well is used. Those figures are not a guarantee that a particular homesite will be approved. Water availability and sanitary disposal are part of the County's determination, and other site restrictions may apply."},
  {heading:"Building codes are not the same as zoning",body:"The County's published information distinguishes building-code enforcement from zoning and permit review. Its guidance identifies the Blue Township/Green Valley area as subject to building codes and inspections, while general building-code requirements elsewhere are more limited. Do not assume that a lack of broad building-code enforcement means a project is exempt from permits, zoning, setbacks or floodplain review."},
  {heading:"Check private restrictions and site conditions",body:"Recorded covenants can impose requirements beyond County rules, such as minimum house size, architectural review or livestock restrictions. Separately, confirm legal access, driveway or road-entrance requirements, easements, floodplain status, setbacks, water service and septic or sewer feasibility. A property can satisfy one requirement and still fail another."},
  {heading:"Get answers tied to the actual parcel",body:"Before making a purchase dependent on future construction, give Planning and Zoning the parcel number, legal description and a clear description of the intended project. Contact the applicable water district and Environmental Health office as well. Ask for property-specific answers and allow enough time in the contract to complete the reviews. The County, not the listing description, makes the official land-use determination."},
 ],
 sources:countySources
},
{
 slug:'buying-land-pottawatomie-county',

 
 
 heroImage:{src:"/images/guides/buying-land-pottawatomie-county.png",alt:"A St. Mary’s Real Estate for-sale sign at a rural Pottawatomie County property"},heroImageVersion:1,contentVersion:4,
 title:'Buying Land in Pottawatomie County',
 category:'LAND & ACREAGE',
 description:'A practical due-diligence checklist for buying acreage, a homesite or development land in Pottawatomie County.',
 updated:'Editorially revised December 2026',
 intro:"Land can look straightforward from the road, but its value depends on what you can actually do with it. Before buying acreage in Pottawatomie County, look beyond the asking price and confirm the intended use, zoning, dwelling limits, water, wastewater, access and site conditions.",
 sections:[
  {heading:"Begin with the reason you want the land",body:"A homesite, pasture, hunting property and future development tract are not interchangeable. Write down what you want to do now and what you may want to do later. A parcel that works well for recreation may not be suitable for another residence or a future split. The intended use should guide every due-diligence question."},
  {heading:"Verify zoning and existing dwelling counts",body:"Do not rely on an MLS description such as “buildable acreage.” Confirm the zoning district, permitted uses and number of existing dwellings within the original quarter-quarter section. In the A1 Agricultural District, the regulations permit two non-farm dwellings per quarter-quarter section. Article 4 contains subdivision provisions and a narrow historical exception involving certain land zoned residential before January 1, 2012. These provisions must be read together with the A1 rules. A third non-farm dwelling is not automatically allowed because the parcel is large or a plat can be prepared. Ask the County to review the specific parcel and proposal."},
  {heading:"Confirm water and wastewater before closing",body:"For A1 property, the regulations generally use a minimum tract size of 3 acres where rural water is available or 5 acres where an individual well will serve the tract. The County Sanitarian determines requirements based on water availability and sanitary disposal. Confirm the actual water source, connection costs and wastewater feasibility. A nearby water line or a passing soil review alone does not establish that a homesite is approved."},
  {heading:"Look closely at access and the land itself",body:"Check road frontage, recorded easements, driveway location, county-road entrance requirements and who maintains private roads or shared drives. Where subdivision rules apply, paved-road and entrance requirements can materially change project costs. Walk the property and consider drainage, slopes, floodplain, timber, ponds, utility corridors, fences and usable building areas. The acreage shown on a listing is not necessarily all usable."},
  {heading:"Calculate the cost of making it usable",body:"Add likely costs for a driveway, water connection or line extension, septic work, electric service, clearing, grading, fencing and outbuildings. Two tracts with the same price per acre can have very different total costs. If your purchase depends on a future home or division, make that feasibility review part of your contract due diligence."},
 ],
 sources:countySources
},
{
 slug:'rural-water-vs-private-well',
 
 
 heroImage:{src:"/images/guides/rural-water-vs-private-well.png",alt:"A realistic comparison of rural water service and a private well"},heroImageVersion:1,contentVersion:4,
 title:'Rural Water vs. Private Well in Pottawatomie County',
 category:'LAND & ACREAGE',
 description:'What buyers should investigate when rural property has rural water or a private well.',
 updated:'Editorially revised December 2026',
 intro:"Water service is one of the first things to investigate when buying rural property. A rural-water connection and a private well can both serve a home, but they involve different costs, responsibilities and questions. The important thing is to confirm what is available at the property, not simply what appears to be nearby.",
 sections:[
  {heading:"A rural-water line is not the same as a connection",body:"First identify which district serves the property and ask whether service is available at that exact location. A line along the road does not mean the parcel has a paid benefit unit, meter or connection. Ask about benefit units, feasibility reviews, tap and meter charges, line extensions, timing, monthly rates and responsibility for the service line. For Rural Water District No. 4, figures previously provided to SMRE were approximately $4,000 for a benefit unit and $150 for a feasibility study. Treat those as planning figures only and confirm current charges directly with the district."},
  {heading:"If the property has a private well",body:"Ask for the well's age, depth, production information, service history and any water-quality test results. Have the pump and pressure equipment evaluated as part of your inspection planning. If the land is vacant, do not assume a new well can be drilled simply because neighboring properties have wells. The proposed homesite must still meet applicable zoning and sanitary requirements."},
  {heading:"Acreage and wastewater rules still matter",body:"Pottawatomie County's A1 regulations generally use a 3-acre minimum where rural water is available and a 5-acre minimum where an individual well is used. The County Sanitarian determines the final requirements based on water availability and sanitary disposal. A tract that meets an acreage threshold is not automatically approved for a home. Septic feasibility, access, setbacks and floodplain conditions also need review."},
  {heading:"Get written numbers before you commit",body:"Ask the district or well professional for property-specific information and estimated costs. Confirm whether a connection already exists, who owns the line and what work remains. Compare the full cost of connection or well installation, not just the monthly water bill. If water availability is essential to your purchase, make confirmation part of the contract's due-diligence period."},
 ],
 sources:[...countySources,{label:'Pottawatomie County Rural Water District No. 4',url:'https://pottawatomie4.krwa.net/'},{label:'Kansas Rural Water Association - find your district',url:'https://krwa.net/damit'},{label:'Pottawatomie County Rural Water District No. 1 - service area and benefit-unit information',url:'https://ruralwaterdistrict1ptks.com/coverage-areas-benefit-unit-cost-and-water-rates'}]
},
{
 slug:'septic-systems-rural-kansas',
 
 
 heroImage:{src:"/images/guides/septic-systems-rural-kansas.png",alt:"A septic system installation on a rural Kansas property"},heroImageVersion:1,contentVersion:4,
 title:'What to Know About Septic Systems in Rural Kansas',
 category:'LAND & ACREAGE',
 description:'The septic, soil and site questions to ask before buying rural property in Northeast Kansas.',
 updated:'Editorially revised December 2026',
 intro:"A rural home without public sewer needs a wastewater system that is suitable for the property and properly approved. For buyers, the key question is not just whether a septic tank is present. It is whether the system is in serviceable condition, fits the site and can handle the property's intended use.",
 sections:[
  {heading:"For a home with an existing system",body:"Ask where the tank and lateral field are located, when the tank was last pumped, and whether service or repair records are available. Look for warning signs such as slow drains, odors, wet ground or recurring backups. Pottawatomie County's facility inspection policy generally requires an application and a pumped and inspected tank for a sale or refinance, with a report submitted to Environmental Health. A recent pump-out may qualify for an exception when documentation is provided. Confirm the current procedure with the County."},
  {heading:"For vacant land, start with the site",body:"A parcel should not be treated as a buildable homesite until wastewater feasibility has been evaluated. Pottawatomie County uses soil profile examinations and site review to help determine what system may be appropriate. Soil conditions, slope, drainage, available area, water source and required setbacks can all affect the result. An informal look at the ground or a neighbor's septic system is not a substitute for a review of your proposed homesite."},
  {heading:"Coordinate the review early",body:"Contact the County Environmental Health office and ask what information, site preparation and scheduling are required. Provide the parcel details and proposed building location. If the property is under contract, make sure the due-diligence period allows time for the examination and any follow-up. A favorable soil profile is only one part of the overall zoning, water and site approval process."},
  {heading:"Make the system part of your ownership budget",body:"For an existing home, understand the age and type of system, maintenance needs and any known repairs. For vacant land, include the likely installation cost when comparing properties. If septic feasibility is central to the purchase, resolve the question before closing rather than assuming it can be handled afterward."},
 ],
 sources:[...countySources,{label:'Pottawatomie County Environmental Health - permits, inspections and County Sanitarian contact',url:'https://www.pottcounty.org/151/Environmental-Health'},{label:'K-State Research and Extension - Site and Soil Evaluation for Onsite Wastewater Systems',url:'https://bookstore.ksre.ksu.edu/pubs/site-and-soil-evaluation-for-onsite-wastewater-systems_MF2645.pdf'}]
},
{
 slug:'buying-acreage-near-st-marys',

 
 
 heroImage:{src:"/images/guides/buying-acreage-near-st-marys.png",alt:"Acreage near St. Marys, Kansas, with open land and rural property features"},heroImageVersion:1,contentVersion:4,
 title:'Buying Acreage Near St. Marys, Kansas',
 category:'LOCAL BUYING',
 description:'A practical checklist for buyers considering homes, farms and acreage around St. Marys.',
 updated:'Editorially revised December 2026',
 intro:"Acreage near St. Marys can offer room for a shop, pasture, gardens or simply more space between neighbors. It also brings responsibilities that are easy to overlook when you are focused on the house or the number of acres. A careful look at the land and its improvements will help you understand what ownership will really involve.",
 sections:[
  {heading:"Decide what you want the acreage to do",body:"Start with how you plan to use the property. A buyer who wants a large yard and a shop may need something very different from a buyer who wants livestock, hay ground, hunting access or a future homesite. Think about the amount and type of land you will realistically maintain, not just the largest acreage your budget allows."},
  {heading:"Evaluate the homesite and improvements",body:"Look at drainage, topography, driveway access, utility locations, trees and the placement of outbuildings. For an existing home, evaluate the roof, foundation, heating and cooling, water supply, septic system and electrical service. Check barns, shops, fencing, gates and drainage too. These features can add value, but they can also create maintenance and repair costs."},
  {heading:"Confirm utilities, access and restrictions",body:"Ask whether the property uses rural water or a private well, and confirm septic feasibility, electric service and internet options. Determine who maintains the road, shared drive, culverts and gates. Review easements, floodplain maps, setbacks and recorded covenants. For land in Pottawatomie County, zoning and dwelling limits should be confirmed with Planning and Zoning before assuming another home or a future split is possible."},
  {heading:"Budget for life after closing",body:"Acreage can mean more mowing, fence repair, driveway maintenance, equipment, fuel and outbuilding upkeep. Consider whether you will need a tractor, mower or other equipment, and whether the property has adequate storage. A smaller, well-maintained tract may be a better fit than a larger property that requires substantial work."},
  {heading:"Compare the whole property, not just price per acre",body:"The value of acreage depends on location, usable ground, improvements, access, utilities, water, timber and the likely buyer pool. Walk the property and compare its condition and costs with other available options. An agent familiar with the local market can help evaluate the real estate, while the appropriate county and utility offices should confirm legal and service questions."},
 ],
 sources:countySources
},
{
 slug:'st-marys-housing-market',
 contentVersion:4,
 
 
 heroImage:{src:"/images/guides/st-marys-housing-market.png",alt:"An elevated view of St. Marys, Kansas, showing its downtown street, homes, and surrounding countryside"},heroImageVersion:1,title:'St. Marys, KS Housing Market',
 category:'LOCAL MARKET',
 description:'A current, data-backed look at the St. Marys residential market, with context for what the numbers do and do not tell you.',
 updated:'Market snapshot: August 2026',
 intro:"St. Marys is a small housing market, which means a few sales can have an outsized effect on monthly statistics. A median price or year-over-year percentage can provide context, but it cannot tell you what a particular home is worth. To understand the market, look at the numbers alongside the properties that actually sold and the homes buyers can choose from today.",
 sections:[
  {heading:"A dated snapshot, not a live market report",body:"The public figures cited in this guide are a snapshot for August 2026: Redfin reported a median sale price of $337,227 over the three months ending in August, a 31.7% year-over-year increase, four homes sold during August and a median 39 days on market. With only four sales in that month, one or two higher- or lower-priced transactions can move the statistics substantially. These figures should be read as historical context, not as a current quote or a prediction."},
  {heading:"Why small-market statistics need context",body:"St. Marys has a mix of property types, ages, sizes and conditions. A renovated home, an older house needing work, a newer build and a property with acreage are not direct substitutes. When those sales are grouped together, the median can move even when values for a particular type of home have changed much less."},
  {heading:"What matters when pricing an individual home",body:"A useful pricing analysis starts with the most comparable recent closed sales, then considers current competition and homes under contract. Location, square footage, condition, updates, basement finish, garage, lot, outbuildings and functional layout all matter. The number of competing listings and how quickly similar homes are selling can be just as important as a broad median."},
  {heading:"How buyers and sellers should use the data",body:"Buyers can use market statistics to understand the general level of activity, but should compare the specific home with recent alternatives and consider condition and likely repair costs. Sellers should avoid pricing from a single headline statistic or an online estimate. A property-specific comparative market analysis is a better starting point."},
  {heading:"The practical takeaway",body:"In a small market, local knowledge and careful comparable selection matter. Treat broad statistics as background, then evaluate the actual property, its competition and the terms of the market at the time you are making a decision."},
 ],
 sources:[
  {label:'Redfin St. Marys market data',url:'https://www.redfin.com/city/16028/KS/St-Marys/housing-market'},
  {label:'Pottawatomie County 2026 market study',url:'https://www.pottcounty.org/598/Annual-Market-Study-Results'}
 ]
},
{
 slug:'wamego-housing-market',
 contentVersion:4,
 
 
 heroImage:{src:"/images/guides/wamego-ks-housing-market.png",alt:"Wamego, Kansas, with its distinctive water tower and surrounding town"},heroImageVersion:1,title:'Wamego, KS Housing Market',
 category:'LOCAL MARKET',
 description:'A current public-data snapshot of the Wamego housing market and what local buyers and sellers should take from it.',
 updated:'Market snapshot: August 2026',
 intro:"Wamego has its own mix of neighborhoods, home styles and buyer demand, and its market should be evaluated on its own terms rather than treated as an extension of nearby cities. Public market statistics can help establish context, but the most useful analysis comes from comparing similar homes and understanding the competition buyers have at a given time.",
 sections:[
  {heading:"Read the numbers with the sample size in mind",body:"The figures in this guide are a snapshot from the source period cited in the original market research, not a live market feed. In a smaller city, a limited number of sales can shift the median price or days-on-market figure noticeably from one month to the next. A percentage change is useful context, but it does not mean every home has gained or lost the same amount."},
  {heading:"Wamego is not one uniform market",body:"Price and demand can vary with location, age, square footage, condition, updates, basement finish, garage, lot size and neighborhood setting. A newer home and an older property that needs significant work may appear in the same city-wide statistics, but they appeal to different buyers and should not be compared as if they were interchangeable."},
  {heading:"What sellers should watch",body:"Look at the most comparable recent sales, then review the homes currently competing for the same buyers. Pay attention to initial asking prices, price reductions, condition and time on market. A well-supported asking price should reflect the property's strengths and limitations, not simply the highest recent sale in town."},
  {heading:"What buyers should consider",body:"Compare the home with realistic alternatives in Wamego and nearby communities. Consider commute, property taxes, insurance, utilities, condition and likely maintenance, not just list price. If a home has been on the market for a while, find out whether the price, condition or terms have changed and assess it against current competition."},
  {heading:"Use local comparisons for a real decision",body:"City-wide data is a starting point, not a substitute for a comparative market analysis. Before setting an offer or listing price, review the most relevant sales and active competition for the specific property. That is the best way to turn broad market information into a useful decision."},
 ],
 sources:[
  {label:'Redfin Wamego market data',url:'https://www.redfin.com/city/19096/KS/Wamego/housing-market'},
  {label:'Zillow Wamego market data',url:'https://www.zillow.com/home-values/41551/wamego-ks/'}
 ]
},
{
 slug:'buying-home-between-topeka-and-manhattan',
 contentVersion:4,
 
 
 heroImage:{src:"/images/guides/buying-home-between-topeka-manhattan.png",alt:"A welcoming, modest home in a Northeast Kansas residential neighborhood"},heroImageVersion:1,title:'Buying a Home Between Topeka and Manhattan',
 category:'LOCAL BUYING',
 description:'How to approach a home search across St. Marys, Wamego, Topeka, Manhattan and the communities between them.',
 updated:'Editorially revised December 2026',
 intro:"The stretch between Topeka and Manhattan offers buyers a range of choices, from established neighborhoods and smaller communities to homes on acreage. The right location depends on more than the distance between two cities. Consider your daily routine, budget, preferred property type and the kind of community where you want to live.",
 sections:[
  {heading:'Start with your actual weekly driving',body:'Map the places you regularly need to reach rather than choosing a town based only on its distance from Topeka or Manhattan. Work schedules, school routes and road access can make a meaningful difference.'},
  {heading:'Compare communities, not just houses',body:'Consider schools, shopping, healthcare, recreation, internet availability and the type of housing available in each community. A slightly different location may give you a better overall fit even if the house itself is similar.'},
  {heading:'Acreage changes the analysis',body:'Outside city limits, add zoning, water, septic, road access, floodplain and easement questions to the normal home-buying checklist. A house on five acres should not be evaluated like a house on a serviced city lot.'},
  {heading:'Use a focused search',body:'Start with the areas that work for your daily life, then compare homes within those areas. A local agent can also help you understand which properties are actually comparable rather than simply nearby on a map.'}
 ]
},
{
 slug:'selling-home-st-marys',
 
 
 heroImage:{src:"/images/guides/selling-home-st-marys.png",alt:"A traditional St. Marys-style bungalow in an established neighborhood"},heroImageVersion:1,contentVersion:3,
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
 
 
 heroImage:{src:"/images/guides/first-time-home-buyer-northeast-kansas.png",alt:"First-time buyers viewing a modest Northeast Kansas home"},heroImageVersion:1,contentVersion:4,
 title:'Buying Your First Home in Northeast Kansas',
 category:'LOCAL BUYING',
 description:'A practical starting point for first-time buyers shopping in St. Marys, Wamego, Topeka, Manhattan and nearby communities.',
 updated:'Editorially revised December 2026',
 intro:"Buying your first home is easier when you break the process into manageable decisions. Start by deciding what monthly payment is comfortable, get a clear picture of your financing, and then compare homes and communities that fit your budget. You do not need to know everything on day one, but you do need a plan for the major costs and decisions.",
 sections:[
  {heading:"Set a payment that works for your life",body:"A lender's preapproval shows what you may be able to borrow. It does not determine what you should spend. Build a budget that includes principal and interest, property taxes, homeowners insurance, utilities, maintenance and any association dues. Also set aside money for inspections, appraisal, earnest money and closing costs. Leave room for repairs and unexpected expenses after move-in."},
  {heading:"Get preapproved and compare loan offers",body:"A preapproval helps define a realistic price range and shows sellers that you are preparing to buy. Compare lenders and review more than the interest rate. Ask about fees, points, mortgage insurance, loan terms and estimated cash to close. The Consumer Financial Protection Bureau offers useful guidance on preparing to buy and comparing mortgage options."},
  {heading:"Evaluate the whole property",body:"Look at condition, age of major systems, roof, foundation, windows, heating and cooling, drainage and signs of past repairs. Consider property taxes, insurance availability, utility costs and likely maintenance. A lower-priced home that needs substantial work may require more cash over the first few years than a home with a higher asking price and fewer immediate repairs."},
  {heading:"Understand inspections and appraisal",body:"A home inspection evaluates the property's condition; an appraisal estimates market value for the lender. They serve different purposes. Review the inspection findings carefully and understand the deadlines and options in your purchase contract. Your agent can help explain the transaction process, but inspectors, lenders and qualified professionals should answer questions within their specialties."},
  {heading:"Ask about assistance programs early",body:"The Kansas Housing Resources Corporation offers a First Time Homebuyer program for eligible buyers through participating lenders. Availability and requirements can change, and assistance is subject to program rules for income, location and purchase eligibility. Ask a participating lender whether you qualify before building the assistance into your budget."},
  {heading:"Use local knowledge",body:"In Northeast Kansas, property questions can vary considerably between an in-town home and a rural property. Taxes, utilities, septic, private wells, access and internet availability deserve attention. An agent can help you compare locations and understand contract steps while your lender, inspector and other specialists handle their respective reviews."},
 ],
 sources:[...homebuyingSources,{label:'Kansas Housing Resources Corporation First Time Homebuyer',url:'https://kshousingcorp.org/homeownership/first-time-homebuyer/'}]
},
{
 slug:'buying-land-northeast-kansas',
 
 
 heroImage:{src:"/images/guides/buying-land-northeast-kansas.png",alt:"A rural Kansas farm entrance with a red gate, gravel lane, and open fields"},heroImageVersion:1,contentVersion:4,
 title:'Buying Land in Northeast Kansas',
 category:'LAND & ACREAGE',
 description:'Questions to answer before buying acreage, a homesite or investment land in Northeast Kansas.',
 updated:'Editorially revised December 2026',
 intro:"Buying land in Northeast Kansas can mean purchasing a future homesite, recreational ground, pasture or an investment for later. The challenge is that land can look simple on a listing sheet while the details that determine its usefulness are less obvious. Before making an offer, confirm the intended use and investigate the property itself.",
 sections:[
  {heading:"Confirm the intended use is allowed",body:"Check zoning, minimum tract sizes, subdivision rules, building restrictions and recorded covenants. Requirements vary by county and zoning district. In Pottawatomie County A1 zoning, two non-farm dwellings are permitted per quarter-quarter section, and related subdivision provisions must be read alongside that limit. Do not assume a parcel can be split or support an additional home because it has enough acreage. Ask the local planning office to review the specific legal description and proposal."},
  {heading:"Verify water, wastewater and utilities",body:"Determine whether the property has public or rural water, a private well, electric service and a practical wastewater option. Ask providers about connection availability and actual costs. For vacant land, establish septic or other wastewater feasibility for the proposed homesite. Nearby utility lines do not guarantee an affordable connection."},
  {heading:"Understand access and physical conditions",body:"Confirm legal road access, recorded easements, driveway location and responsibility for maintaining private roads or shared drives. Walk the land and look at drainage, slope, floodplain, timber, ponds, soil, fences and utility corridors. Consider where a house, driveway, septic area and outbuildings could realistically fit."},
  {heading:"Separate current use from future potential",body:"A parcel may be attractive for farming, recreation or a single homesite without being suitable for development. If the asking price depends on future division, multiple homes or commercial use, verify that path with the appropriate local authority before relying on it. Treat future potential as unconfirmed until the relevant approvals are understood."},
  {heading:"Compare total cost, not just price per acre",body:"Land value depends on location, usable ground, access, water, improvements, road frontage, timber and demand. Add likely costs for clearing, grading, fencing, utilities, driveway and wastewater work. Price per acre is a useful comparison, but it does not capture the cost of making the property fit your plans."},
 ],
 sources:countySources
},
{
 slug:'five-acres-pottawatomie-county',

 
 
 heroImage:{src:"/images/guides/what-five-acres-gets-you.png",alt:"A five-acre rural property with a home, outbuilding, pasture, and room to use the land"},heroImageVersion:1,contentVersion:4,
 title:'What Does 5 Acres Actually Get You in Pottawatomie County?',
 category:'LAND & ACREAGE',
 description:'Five acres can mean very different things depending on zoning, utilities, access and the property itself.',
 updated:'Editorially revised December 2026',
 intro:"Five acres sounds like a clear measure of space, but it does not tell you how much of a property is usable, whether a home can be built or what else may be allowed. In Pottawatomie County, zoning, water, wastewater, access and the history of the original land division can all affect what a five-acre tract can support.",
 sections:[
  {heading:"Five acres on paper may be less on the ground",body:"Slopes, drainage areas, easements, ponds, setbacks, roads and utility locations can limit where improvements fit. A tract may contain five acres but have a much smaller practical building area. Walk the property and think about the location of a home, driveway, septic field, well or water line, shop and outdoor space before deciding the layout works."},
  {heading:"Acreage thresholds are not building approval",body:"In A1 agricultural zoning, Pottawatomie County generally uses a minimum of 3 acres when rural water is available and 5 acres when an individual well is used. The County Sanitarian determines the final requirements based on water availability and sanitary disposal. Meeting the acreage threshold does not by itself establish that the proposed homesite is acceptable. Zoning, wastewater feasibility, access, floodplain and setbacks still need review."},
  {heading:"The number of homes is not based only on the parcel size",body:"The A1 Agricultural District permits two non-farm dwellings per original quarter-quarter section. That limit follows the original land division, not simply the acreage of the current parcel. Existing dwellings elsewhere in that quarter-quarter can affect what remains possible. Article 4 contains additional subdivision provisions and a narrow historical exception, but a third dwelling is not automatically allowed by platting or parcel size. Confirm the zoning history, existing dwelling count and proposed use with County Planning and Zoning."},
  {heading:"Plan the entire site before you buy",body:"Sketch a possible home location, driveway, septic area, water service, outbuildings and any fencing or livestock areas. Check road access, easements, drainage and utility costs. If the property is intended for a future home, make the purchase contingent on completing the necessary feasibility checks rather than relying on the acreage alone."},
 ],
 sources:countySources
},
{
 slug:'building-on-acreage-northeast-kansas',

 
 
 heroImage:{src:"/images/guides/building-on-acreage-northeast-kansas.png",alt:"A home under construction on a clean rural Northeast Kansas homesite"},heroImageVersion:1,contentVersion:4,
 title:'Building on Acreage in Northeast Kansas',
 category:'LAND & ACREAGE',
 description:'A practical look at zoning, dwelling limits, roads, water, septic and site planning before building on rural land in Northeast Kansas.',
 updated:'Editorially revised December 2026',
 intro:"Building on acreage involves more than choosing a house plan and finding a parcel with enough land. Zoning, existing dwellings, water, wastewater, access, floodplain, setbacks and private restrictions can all affect what is possible. Rules vary by county, so this guide uses Pottawatomie County as a local example and highlights the questions to resolve before purchasing land.",
 sections:[
  {heading:"Define the project and confirm zoning",body:"Tell the planning office exactly what you intend to build: a primary home, an additional family dwelling, a shop, a caretaker dwelling or a future split into separate lots. These uses may be treated differently. Confirm the parcel's zoning district and permitted uses before relying on an MLS description or an assumption that agricultural land can accommodate any residential plan."},
  {heading:"Understand the A1 dwelling limit",body:"Pottawatomie County Article 5, Section 5.1.5(c), states that two non-farm dwellings are permitted for each quarter-quarter section in the A1 Agricultural District. The limit is tied to the original land division, not simply the acreage of the parcel being purchased. Existing houses elsewhere in that original quarter-quarter may affect the count. The regulations address qualifying farm-family and farm-employee dwellings separately, so do not assume those uses are treated the same as non-farm dwellings."},
  {heading:"Do not assume a third dwelling is permitted",body:"Article 4 includes subdivision provisions for residential development involving more than two houses in a quarter-quarter section and a narrow exception for certain original quarter-quarter sections zoned residential before January 1, 2012. Those provisions must be read with Article 5's A1 dwelling limit. A plat does not automatically make a third non-farm dwelling permissible. The County must determine how the rules apply to the parcel, zoning history and proposed use."},
  {heading:"Road standards can change the project cost",body:"Where subdivision platting is required, Article 4.5.2 addresses paved county-road access and internal roads for subdivisions with more than two lots, subject to stated waiver provisions. If a required road is not paved, a paving agreement may be necessary before preliminary plat submission. An existing gravel road or driveway should not be assumed to meet subdivision standards. Discuss the proposal with Planning and Zoning and the County Engineer before buying for a multi-home project."},
  {heading:"Confirm water, septic and the actual building area",body:"In A1, the regulations generally use a minimum tract size of 3 acres where rural water is available and 5 acres where an individual well will serve the tract. The County Sanitarian determines the final requirements based on water availability and sanitary disposal. Also review floodplain, drainage, stream and pond setbacks, easements, utilities, driveway access and private covenants. A parcel can have substantial acreage but only a few practical building locations."},
  {heading:"Get a parcel-specific answer",body:"Provide Planning and Zoning with the parcel number, legal description, zoning, existing dwelling locations and a clear description of the project. Contact the County Sanitarian and water provider as well. An agent can help identify the questions and coordinate due diligence, but the County makes the official zoning and development determinations."},
 ],
 sources:countySources
},
{
 slug:'home-selling-process-step-by-step',
 
 
 heroImage:{src:"/images/guides/understanding-home-selling-process.png",alt:"A residential home with a real estate sign showing the transition from for sale to sold"},heroImageVersion:1,contentVersion:4,
 title:'Understanding the Home-Selling Process',
 category:'LOCAL SELLING',
 description:'A step-by-step explanation of preparing, listing, negotiating and closing on a home in Northeast Kansas.',
 updated:'Editorially revised December 2026',
 intro:"Selling a home is a series of decisions, deadlines and conversations. A clear plan helps you prepare the property, understand the market, compare offers and keep the transaction moving after a contract is accepted. The details vary by property and contract, but most sales follow the same broad sequence.",
 sections:[
  {heading:"Start with the property and your goals",body:"Talk through your timing, plans and priorities before setting a price. Review recent comparable sales and current competition, then identify repairs, maintenance or presentation work worth considering. The goal is not to make every possible improvement. It is to understand what buyers are likely to notice and where preparation may make a difference."},
  {heading:"Gather information and prepare the home",body:"Collect details about improvements, roof and mechanical-system ages, utilities, appliances, permits, warranties and any known issues. For rural properties, organize information about acreage, boundaries, access, outbuildings, fencing, water and septic. Complete agreed-upon cleaning and repairs, and make the home easy to show. Accurate information and good photographs help buyers evaluate the property."},
  {heading:"Set a supported price and launch the listing",body:"Pricing should reflect comparable closed sales, current competition, condition and the likely buyer pool. Once the listing information and marketing are ready, the property is entered into the applicable MLS and promoted to prospective buyers. Your agent should explain how showings are arranged, how feedback is handled and how updates will be communicated."},
  {heading:"Compare the complete offer",body:"Look beyond the purchase price. Review financing, earnest money, inspection and appraisal provisions, contingencies, requested concessions, closing date, included items and possession terms. A higher offer may carry more risk or cost than another offer with stronger terms. Compare the likely net proceeds and certainty of closing, not just the headline number."},
  {heading:"Manage deadlines after acceptance",body:"The contract may include inspection, financing, appraisal, title and other deadlines. Keep a copy of the signed agreement and know which dates require action. If inspection issues or repair requests arise, consider the contract language, the nature of the issue, cost and effect on closing before responding. Your agent should help keep communication and deadlines organized."},
  {heading:"Prepare for closing and possession",body:"The title company coordinates title work, payoff information, closing documents and settlement figures. Review your estimated proceeds, confirm agreed repairs or concessions, arrange utilities and move-out plans, and follow the contract's requirements for property condition and possession. Keys, garage remotes, access codes and other agreed items should be delivered as the contract specifies."},
  {heading:"Stay informed through the finish",body:"Appraisal results, lender requirements, title questions or repair negotiations can affect timing. Ask for clear updates about what has been completed, what remains and whether a decision is needed. The written contract controls the parties' obligations; seek legal or tax advice from qualified professionals when a question falls outside your agent's role."},
 ],
 sources:[
  {label:'Kansas Real Estate Commission - consumer information',url:'https://www.krec.ks.gov/'},
  {label:'Consumer Financial Protection Bureau - closing on a home',url:'https://www.consumerfinance.gov/owning-a-home/close/'}
 ]
},

];

export function getGuide(slug:string){return guides.find(g=>g.slug===slug);}
export {countySources};
