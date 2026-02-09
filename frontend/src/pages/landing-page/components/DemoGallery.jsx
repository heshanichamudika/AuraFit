import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const DemoGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Tops', 'Dresses', 'Bottoms', 'Accessories'];

  const demoResults = [
  {
    id: 1,
    category: "Tops",
    beforeImage: "https://images.unsplash.com/photo-1668911240686-fe09797b3043",
    beforeImageAlt: "Young woman with long brown hair in casual white t-shirt standing against plain gray background in natural lighting",
    afterImage: "https://images.unsplash.com/photo-1689692891188-658adfa11fb4",
    afterImageAlt: "Same woman now wearing elegant black blazer over white shirt with confident professional pose against gray background",
    clothingItem: "Black Blazer",
    fitScore: 95
  },
  {
    id: 2,
    category: "Dresses",
    beforeImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1741ff5c5-1766620385855.png",
    beforeImageAlt: "Athletic woman with blonde hair in simple gray tank top and jeans standing in bright modern indoor space",
    afterImage: "https://images.unsplash.com/photo-1607325417657-7b0c151b6044",
    afterImageAlt: "Same woman transformed in flowing red evening dress with elegant draping standing gracefully in same indoor setting",
    clothingItem: "Red Evening Dress",
    fitScore: 92
  },
  {
    id: 3,
    category: "Tops",
    beforeImage: "https://images.unsplash.com/photo-1564280027769-aae6795ec732",
    beforeImageAlt: "Young man with short dark hair in plain white crew neck t-shirt standing casually against neutral beige wall",
    afterImage: "https://images.unsplash.com/photo-1681937704730-883f36a3f930",
    afterImageAlt: "Same man now wearing stylish navy blue denim jacket over white shirt with modern urban fashion look",
    clothingItem: "Denim Jacket",
    fitScore: 97
  },
  {
    id: 4,
    category: "Bottoms",
    beforeImage: "https://images.unsplash.com/photo-1510620455-e44cd42351e0",
    beforeImageAlt: "Fit woman with curly hair in athletic gray sports bra and black leggings in gym environment with equipment visible",
    afterImage: "https://images.unsplash.com/photo-1720788023171-93039db79494",
    afterImageAlt: "Same woman now wearing high-waisted blue jeans with white crop top showing confident casual style in gym setting",
    clothingItem: "High-Waist Jeans",
    fitScore: 94
  },
  {
    id: 5,
    category: "Dresses",
    beforeImage: "https://images.unsplash.com/photo-1575483844244-06795bfbc9ba",
    beforeImageAlt: "Young woman with long dark hair in simple black tank top and jeans standing outdoors with green foliage background",
    afterImage: "https://images.unsplash.com/photo-1552782260-87c413606604",
    afterImageAlt: "Same woman wearing elegant floral summer dress with flowing fabric in outdoor garden setting with natural lighting",
    clothingItem: "Floral Summer Dress",
    fitScore: 96
  },
  {
    id: 6,
    category: "Accessories",
    beforeImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1e3cbd02a-1763294190323.png",
    beforeImageAlt: "Professional man with beard in plain white dress shirt and dark trousers standing in modern office environment",
    afterImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1a5bf1c5b-1763293635044.png",
    afterImageAlt: "Same man now wearing burgundy silk tie with white shirt creating polished business professional appearance in office",
    clothingItem: "Silk Tie",
    fitScore: 93
  }];


  const filteredResults = selectedCategory === 'All' ?
  demoResults :
  demoResults?.filter((item) => item?.category === selectedCategory);

  return (
    <section className="bg-muted py-12 md:py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 md:px-6 py-2 md:py-3 mb-4 md:mb-6">
            <Icon name="Image" size={20} color="var(--color-primary)" />
            <span className="text-xs md:text-sm font-medium text-primary">
              Real Results
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-3 md:mb-4">
            See the Transformation
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8">
            Browse through real examples of our AI-powered virtual try-on technology in action
          </p>

          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories?.map((category) =>
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`
                  px-4 md:px-6 py-2 md:py-3 rounded-full text-xs md:text-sm font-medium
                  transition-all duration-base active:scale-[0.97]
                  ${selectedCategory === category ?
              'bg-primary text-primary-foreground shadow-warm-sm' :
              'bg-card text-foreground hover:bg-card/80'}
                `
              }>

                {category}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {filteredResults?.map((result) =>
          <div
            key={result?.id}
            className="bg-card rounded-xl overflow-hidden shadow-warm-md hover:shadow-warm-lg transition-all duration-base group">

              <div className="grid grid-cols-2 gap-0">
                <div className="relative overflow-hidden">
                  <div className="absolute top-2 left-2 z-10 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-xs font-medium text-foreground">
                      Before
                    </span>
                  </div>
                  <Image
                  src={result?.beforeImage}
                  alt={result?.beforeImageAlt}
                  className="w-full h-48 md:h-56 lg:h-64 object-cover group-hover:scale-105 transition-transform duration-base" />

                </div>

                <div className="relative overflow-hidden">
                  <div className="absolute top-2 right-2 z-10 bg-primary/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-xs font-medium text-primary-foreground">
                      After
                    </span>
                  </div>
                  <Image
                  src={result?.afterImage}
                  alt={result?.afterImageAlt}
                  className="w-full h-48 md:h-56 lg:h-64 object-cover group-hover:scale-105 transition-transform duration-base" />

                </div>
              </div>

              <div className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm md:text-base font-heading font-semibold text-foreground">
                    {result?.clothingItem}
                  </h3>
                  <span className="text-xs caption text-muted-foreground bg-muted px-2 py-1 rounded">
                    {result?.category}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Target" size={16} color="var(--color-success)" />
                    <span className="text-xs md:text-sm font-medium text-success">
                      Fit Score
                    </span>
                  </div>
                  <span className="text-base md:text-lg font-heading font-bold text-success data-text">
                    {result?.fitScore}%
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {filteredResults?.length === 0 &&
        <div className="text-center py-12 md:py-16">
            <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
            <p className="text-sm md:text-base text-muted-foreground">
              No results found for this category
            </p>
          </div>
        }
      </div>
    </section>);

};

export default DemoGallery;