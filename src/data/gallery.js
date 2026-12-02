import ignite from '../assets/images/gallery/ignite-2026.jpg'
import fun4 from '../assets/images/gallery/4un-house.jpg'
import birthday from '../assets/images/gallery/birthday-pool-party.jpg'
import fyb from '../assets/images/gallery/fyb-week.jpg'
import june from '../assets/images/gallery/hello-june.jpg'
import thanks2k from '../assets/images/gallery/thank-you-2k.jpg'
import drinks from '../assets/images/gallery/drinks-menu.jpg'
import food from '../assets/images/gallery/food-menu.jpg'
import thumbMsc from '../assets/images/gallery/thumbnail-msc.jpg'
import thumbPhd from '../assets/images/gallery/thumbnail-phd.jpg'
import thumbEurope from '../assets/images/gallery/thumbnail-europe.jpg'

export const categories = [
  { id: "all", label: "All" },
  { id: "events", label: "Events" },
  { id: "social", label: "Social posts" },
  { id: "menus", label: "Menus" },
  { id: "thumbnails", label: "Thumbnails" },
]

export const gallery = [
  { id: "ignite", category: "events", title: "Ignite 2026", type: "Convention promo flyer", src: ignite, width: 1080, height: 1080, alt: "Ignite 2026 National Youth Convention flyer in gold and red" },
  { id: "4un", category: "events", title: "4UN House", type: "Social event flyer", src: fun4, width: 864, height: 1080, alt: "4UN House event flyer with games, karaoke and movie night" },
  { id: "birthday", category: "events", title: "Birthday pool party", type: "Invitation design", src: birthday, width: 1080, height: 1078, alt: "Birthday pool party invitation in gold on a dark background" },
  { id: "fyb", category: "social", title: "FYB Week", type: "University event post", src: fyb, width: 1080, height: 1080, alt: "Final year week schedule post with a graduate in a cap and gown" },
  { id: "june", category: "social", title: "Hello June", type: "Real estate social post", src: june, width: 1080, height: 1080, alt: "Hello June real estate services post with house keys" },
  { id: "2k", category: "social", title: "Thank you, 2K", type: "LinkedIn milestone post", src: thanks2k, width: 800, height: 1000, alt: "Thank you 2K followers milestone post with gold balloon numbers" },
  { id: "drinks", category: "menus", title: "Shiro drinks menu", type: "Print menu", src: drinks, width: 707, height: 1000, alt: "Shiro drinks menu listing cognac, tequila, whiskey, wines and champagne" },
  { id: "food", category: "menus", title: "Shiro food menu", type: "Print menu", src: food, width: 707, height: 1000, alt: "Shiro food menu listing platters, grills, appetizers and sushi" },
  { id: "msc", category: "thumbnails", title: "Fully funded MSc, UK", type: "YouTube thumbnail", src: thumbMsc, width: 1080, height: 606, alt: "YouTube thumbnail: fully funded MSc scholarship in the UK" },
  { id: "phd", category: "thumbnails", title: "Fully funded PhD, UK", type: "YouTube thumbnail", src: thumbPhd, width: 1080, height: 607, alt: "YouTube thumbnail: fully funded PhD scholarship in the UK" },
  { id: "europe", category: "thumbnails", title: "Study free in Europe", type: "YouTube thumbnail", src: thumbEurope, width: 1080, height: 602, alt: "YouTube thumbnail: study for free in three European countries" },
]