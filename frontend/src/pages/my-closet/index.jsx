import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import Button from '../../components/ui/Button';
import { useToast } from '../../components/ui/ToastNotification';
import FilterChips from './components/FilterChips';
import SortDropdown from './components/SortDropdown';
import SearchBar from './components/SearchBar';
import TryOnCard from './components/TryOnCard';
import EmptyState from './components/EmptyState';
import BulkActions from './components/BulkActions';
import LoadingSkeleton from './components/LoadingSkeleton';
import Icon from '../../components/AppIcon';


const MyCloset = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [filteredTryOns, setFilteredTryOns] = useState([]);

  const mockTryOns = [
  {
    id: 1,
    itemName: "Elegant Summer Dress",
    image: "https://images.unsplash.com/photo-1667152384202-6fe023002b87",
    imageAlt: "Woman wearing elegant white summer dress with floral pattern standing in bright outdoor setting with natural lighting",
    savedDate: "2025-12-26T10:30:00",
    category: "dresses",
    fitScore: 94,
    tags: ["Summer", "Casual", "Floral"],
    isNew: true,
    usageCount: 1
  },
  {
    id: 2,
    itemName: "Classic Denim Jacket",
    image: "https://images.unsplash.com/photo-1545333756-bf0d13df146e",
    imageAlt: "Young woman wearing classic blue denim jacket over white t-shirt in urban street setting with modern architecture background",
    savedDate: "2025-12-25T14:20:00",
    category: "tops",
    fitScore: 89,
    tags: ["Casual", "Denim", "Layering"],
    isNew: false,
    usageCount: 5
  },
  {
    id: 3,
    itemName: "High-Waisted Black Jeans",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_16b51952a-1766749565184.png",
    imageAlt: "Fashion model wearing high-waisted black skinny jeans with white crop top in minimalist studio setting with soft lighting",
    savedDate: "2025-12-24T09:15:00",
    category: "bottoms",
    fitScore: 92,
    tags: ["Formal", "Versatile", "Classic"],
    isNew: false,
    usageCount: 8
  },
  {
    id: 4,
    itemName: "Bohemian Maxi Skirt",
    image: "https://images.unsplash.com/photo-1632253150720-4209dabb0316",
    imageAlt: "Woman in flowing bohemian maxi skirt with colorful patterns twirling in outdoor garden setting with flowers and greenery",
    savedDate: "2025-12-23T16:45:00",
    category: "bottoms",
    fitScore: 87,
    tags: ["Bohemian", "Summer", "Flowy"],
    isNew: false,
    usageCount: 3
  },
  {
    id: 5,
    itemName: "Leather Crossbody Bag",
    image: "https://images.unsplash.com/photo-1600857062241-98e5dba7f214",
    imageAlt: "Stylish brown leather crossbody bag with gold hardware worn by woman in beige coat against neutral urban background",
    savedDate: "2025-12-22T11:30:00",
    category: "accessories",
    fitScore: 95,
    tags: ["Leather", "Everyday", "Chic"],
    isNew: false,
    usageCount: 12
  },
  {
    id: 6,
    itemName: "Silk Blouse - Ivory",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_13baa6234-1763299615763.png",
    imageAlt: "Professional woman wearing elegant ivory silk blouse with subtle sheen in bright office setting with natural window light",
    savedDate: "2025-12-21T13:20:00",
    category: "tops",
    fitScore: 91,
    tags: ["Formal", "Silk", "Professional"],
    isNew: false,
    usageCount: 6
  },
  {
    id: 7,
    itemName: "Cocktail Dress - Navy",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a702b2db-1764650959005.png",
    imageAlt: "Elegant woman in navy blue cocktail dress with fitted bodice and flowing skirt at evening event with ambient lighting",
    savedDate: "2025-12-20T18:00:00",
    category: "dresses",
    fitScore: 93,
    tags: ["Evening", "Formal", "Elegant"],
    isNew: false,
    usageCount: 2
  },
  {
    id: 8,
    itemName: "Statement Sunglasses",
    image: "https://images.unsplash.com/photo-1548547220-8ce9c7442c54",
    imageAlt: "Close-up of woman wearing oversized black statement sunglasses with gold accents in bright outdoor summer setting",
    savedDate: "2025-12-19T10:10:00",
    category: "accessories",
    fitScore: 88,
    tags: ["Summer", "Bold", "Fashion"],
    isNew: false,
    usageCount: 4
  }];


  const categories = [
  { value: 'all', label: 'All Items', icon: 'LayoutGrid', count: mockTryOns?.length },
  { value: 'tops', label: 'Tops', icon: 'Shirt', count: mockTryOns?.filter((t) => t?.category === 'tops')?.length },
  { value: 'bottoms', label: 'Bottoms', icon: 'Scissors', count: mockTryOns?.filter((t) => t?.category === 'bottoms')?.length },
  { value: 'dresses', label: 'Dresses', icon: 'Sparkles', count: mockTryOns?.filter((t) => t?.category === 'dresses')?.length },
  { value: 'accessories', label: 'Accessories', icon: 'Watch', count: mockTryOns?.filter((t) => t?.category === 'accessories')?.length }];


  const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'highest-rated', label: 'Highest Rated' },
  { value: 'most-used', label: 'Most Used' }];


  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);

  useEffect(() => {
    let filtered = [...mockTryOns];

    if (activeCategory !== 'all') {
      filtered = filtered?.filter((item) => item?.category === activeCategory);
    }

    if (searchQuery?.trim()) {
      filtered = filtered?.filter((item) =>
      item?.itemName?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      item?.tags?.some((tag) => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    switch (sortBy) {
      case 'newest':
        filtered?.sort((a, b) => new Date(b.savedDate) - new Date(a.savedDate));
        break;
      case 'oldest':
        filtered?.sort((a, b) => new Date(a.savedDate) - new Date(b.savedDate));
        break;
      case 'highest-rated':
        filtered?.sort((a, b) => b?.fitScore - a?.fitScore);
        break;
      case 'most-used':
        filtered?.sort((a, b) => b?.usageCount - a?.usageCount);
        break;
      default:
        break;
    }

    setFilteredTryOns(filtered);
  }, [activeCategory, sortBy, searchQuery]);

  const handleShare = (id) => {
    showToast('Share link copied to clipboard!', 'success');
  };

  const handleDownload = (id) => {
    showToast('Downloading image...', 'info');
  };

  const handleDelete = (id) => {
    showToast('Item removed from closet', 'success', 3000, {
      label: 'Undo',
      onClick: () => showToast('Item restored', 'success')
    });
  };

  const handleCreateOutfit = (id) => {
    navigate('/upload-page');
    showToast('Starting new outfit creation', 'info');
  };

  const handleSelectAll = () => {
    setSelectedItems(filteredTryOns?.map((item) => item?.id));
  };

  const handleDeselectAll = () => {
    setSelectedItems([]);
  };

  const handleDeleteSelected = () => {
    showToast(`${selectedItems?.length} items removed from closet`, 'success');
    setSelectedItems([]);
  };

  const handleDownloadSelected = () => {
    showToast(`Downloading ${selectedItems?.length} items...`, 'info');
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      <main className="pt-20 pb-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-8 md:mb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8">
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-2">
                  My Virtual Closet
                </h1>
                <p className="text-base md:text-lg text-muted-foreground">
                  Manage and organize your saved try-on results
                </p>
              </div>
              <Button
                variant="default"
                size="lg"
                iconName="Plus"
                iconPosition="left"
                onClick={() => navigate('/upload-page')}
                className="mt-4 md:mt-0">

                Create New Try-On
              </Button>
            </div>

            {!isLoading && mockTryOns?.length > 0 &&
            <>
                <div className="mb-6">
                  <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search by item name or tags..." />

                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 mb-6">
                  <FilterChips
                  categories={categories}
                  activeCategory={activeCategory}
                  onCategoryChange={setActiveCategory} />

                  <SortDropdown
                  value={sortBy}
                  onChange={setSortBy}
                  options={sortOptions} />

                </div>

                {selectedItems?.length > 0 &&
              <div className="mb-6">
                    <BulkActions
                  selectedCount={selectedItems?.length}
                  totalCount={filteredTryOns?.length}
                  onSelectAll={handleSelectAll}
                  onDeselectAll={handleDeselectAll}
                  onDeleteSelected={handleDeleteSelected}
                  onDownloadSelected={handleDownloadSelected} />

                  </div>
              }
              </>
            }
          </div>

          {isLoading ?
          <LoadingSkeleton /> :
          mockTryOns?.length === 0 ?
          <EmptyState /> :
          filteredTryOns?.length === 0 ?
          <div className="flex flex-col items-center justify-center min-h-[400px] px-6 py-12 text-center">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-muted rounded-full flex items-center justify-center mb-6">
                <Icon name="Search" size={40} color="var(--color-muted-foreground)" />
              </div>
              <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-3">
                No Results Found
              </h2>
              <p className="text-base text-muted-foreground max-w-md mb-6">
                Try adjusting your filters or search terms to find what you're looking for
              </p>
              <Button
              variant="outline"
              size="lg"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}>

                Clear Filters
              </Button>
            </div> :

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredTryOns?.map((tryOn) =>
            <TryOnCard
              key={tryOn?.id}
              tryOn={tryOn}
              onShare={handleShare}
              onDownload={handleDownload}
              onDelete={handleDelete}
              onCreateOutfit={handleCreateOutfit} />

            )}
            </div>
          }
        </div>
      </main>
    </div>);

};

export default MyCloset;