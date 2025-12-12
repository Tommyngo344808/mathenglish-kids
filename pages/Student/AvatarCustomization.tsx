import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgressStore } from '../../stores/useProgressStore';
import { useUIStore } from '../../stores/useUIStore';
import { AVATARS, ACCESSORIES, PETS } from '../../data/avatarData';
import { AvatarAccessory } from '../../types/gamification';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { ArrowLeft, ShoppingCart, Lock, Check, Star } from 'lucide-react';

const AvatarCustomization: React.FC = () => {
  const navigate = useNavigate();
  const { progress, spendCoins, equipAccessory } = useProgressStore();
  const language = useUIStore((state) => state.language);
  
  const [selectedTab, setSelectedTab] = useState<'avatars' | 'accessories' | 'pets'>('avatars');
  const [selectedCategory, setSelectedCategory] = useState<string>('HAT');

  if (!progress) return null;

  const handleBuyAccessory = (accessory: AvatarAccessory) => {
    if (progress.coins >= accessory.price) {
      const success = spendCoins(accessory.price);
      if (success) {
        // Add to owned accessories (in real app, update store)
        alert(language === 'en' ? 'Item purchased!' : 'Đã mua vật phẩm!');
      }
    }
  };

  const handleEquipAccessory = (accessoryId: string) => {
    equipAccessory(accessoryId);
  };

  const isAccessoryOwned = (accessoryId: string) => {
    return progress.ownedAccessories.includes(accessoryId);
  };

  const isAccessoryEquipped = (accessoryId: string) => {
    return progress.equippedAccessories.includes(accessoryId);
  };

  const canUnlock = (unlockLevel?: number) => {
    return !unlockLevel || progress.level >= unlockLevel;
  };

  const filteredAccessories = ACCESSORIES.filter(acc => acc.type === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-4 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/student')}
            icon={<ArrowLeft size={20} />}
          >
            {language === 'en' ? 'Back' : 'Quay lại'}
          </Button>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-yellow-50 text-yellow-600 px-4 py-2 rounded-full border border-yellow-200">
              <Star size={20} fill="currentColor" />
              <span className="font-bold">{progress.coins}</span>
              <span className="text-sm">{language === 'en' ? 'coins' : 'xu'}</span>
            </div>
            <div className="text-sm text-slate-600">
              {language === 'en' ? 'Level' : 'Cấp'} <span className="font-bold text-primary">{progress.level}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            {language === 'en' ? 'Customize Your Avatar' : 'Tùy chỉnh nhân vật'}
          </h1>
          <p className="text-slate-600">
            {language === 'en' ? 'Make your character unique!' : 'Tạo nhân vật độc đáo của bạn!'}
          </p>
        </div>

        {/* Avatar Preview */}
        <Card className="max-w-md mx-auto mb-8 p-8 bg-gradient-to-br from-blue-100 to-purple-100">
          <div className="text-center">
            <div className="text-8xl mb-4">{progress.currentAvatar}</div>
            <div className="flex justify-center gap-2 flex-wrap">
              {progress.equippedAccessories.map(accId => {
                const acc = ACCESSORIES.find(a => a.id === accId);
                return acc ? (
                  <div key={accId} className="text-3xl">
                    {acc.imageUrl}
                  </div>
                ) : null;
              })}
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-6">
          <button
            onClick={() => setSelectedTab('avatars')}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              selectedTab === 'avatars'
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {language === 'en' ? 'Avatars' : 'Nhân vật'}
          </button>
          <button
            onClick={() => setSelectedTab('accessories')}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              selectedTab === 'accessories'
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {language === 'en' ? 'Accessories' : 'Phụ kiện'}
          </button>
          <button
            onClick={() => setSelectedTab('pets')}
            className={`px-6 py-3 rounded-xl font-bold transition-all ${
              selectedTab === 'pets'
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {language === 'en' ? 'Pets' : 'Thú cưng'}
          </button>
        </div>

        {/* Avatars Tab */}
        {selectedTab === 'avatars' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {AVATARS.map((avatar) => {
              const unlocked = canUnlock(avatar.unlockLevel);
              const isSelected = progress.currentAvatar === avatar.imageUrl;

              return (
                <Card
                  key={avatar.id}
                  className={`p-6 text-center cursor-pointer transition-all ${
                    isSelected ? 'border-2 border-primary bg-primary/5' : 'hover:shadow-lg'
                  } ${!unlocked ? 'opacity-50' : ''}`}
                  onClick={() => unlocked && alert('Avatar changed!')}
                >
                  <div className="text-6xl mb-3">{avatar.imageUrl}</div>
                  <div className="font-bold text-slate-800 mb-1">{avatar.name}</div>
                  {!unlocked && (
                    <div className="flex items-center justify-center gap-1 text-xs text-slate-500">
                      <Lock size={12} />
                      <span>{language === 'en' ? 'Level' : 'Cấp'} {avatar.unlockLevel}</span>
                    </div>
                  )}
                  {isSelected && (
                    <div className="mt-2 text-green-600 flex items-center justify-center gap-1">
                      <Check size={16} />
                      <span className="text-xs font-bold">
                        {language === 'en' ? 'Selected' : 'Đang dùng'}
                      </span>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}

        {/* Accessories Tab */}
        {selectedTab === 'accessories' && (
          <>
            {/* Category Filter */}
            <div className="flex justify-center gap-2 mb-6 flex-wrap">
              {['HAT', 'GLASSES', 'OUTFIT', 'BACKGROUND'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                    selectedCategory === cat
                      ? 'bg-purple-500 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {filteredAccessories.map((accessory) => {
                const unlocked = canUnlock(accessory.unlockLevel);
                const owned = isAccessoryOwned(accessory.id);
                const equipped = isAccessoryEquipped(accessory.id);

                return (
                  <Card
                    key={accessory.id}
                    className={`p-6 text-center ${
                      equipped ? 'border-2 border-green-500 bg-green-50' : ''
                    } ${!unlocked ? 'opacity-50' : ''}`}
                  >
                    <div className="text-5xl mb-3">{accessory.imageUrl}</div>
                    <div className="font-bold text-slate-800 text-sm mb-2">
                      {accessory.name[language]}
                    </div>

                    {!unlocked && (
                      <div className="flex items-center justify-center gap-1 text-xs text-slate-500 mb-2">
                        <Lock size={12} />
                        <span>{language === 'en' ? 'Level' : 'Cấp'} {accessory.unlockLevel}</span>
                      </div>
                    )}

                    {unlocked && !owned && (
                      <Button
                        variant="fun"
                        size="sm"
                        onClick={() => handleBuyAccessory(accessory)}
                        disabled={progress.coins < accessory.price}
                        icon={<ShoppingCart size={14} />}
                      >
                        {accessory.price} 💰
                      </Button>
                    )}

                    {owned && !equipped && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleEquipAccessory(accessory.id)}
                      >
                        {language === 'en' ? 'Equip' : 'Trang bị'}
                      </Button>
                    )}

                    {equipped && (
                      <div className="text-green-600 flex items-center justify-center gap-1">
                        <Check size={16} />
                        <span className="text-xs font-bold">
                          {language === 'en' ? 'Equipped' : 'Đang dùng'}
                        </span>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </>
        )}

        {/* Pets Tab */}
        {selectedTab === 'pets' && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {PETS.map((pet) => {
              const unlocked = canUnlock(pet.unlockLevel);
              const isActive = progress.currentPet?.id === pet.id;

              return (
                <Card
                  key={pet.id}
                  className={`p-6 text-center ${
                    isActive ? 'border-2 border-primary bg-primary/5' : ''
                  } ${!unlocked ? 'opacity-50' : ''}`}
                >
                  <div className="text-6xl mb-3">{pet.imageUrl}</div>
                  <div className="font-bold text-slate-800 mb-1">{pet.name[language]}</div>
                  <div className="text-xs text-slate-600 mb-3">
                    {language === 'en' ? 'Level' : 'Cấp'} {pet.level}
                  </div>

                  {!unlocked && (
                    <div className="flex items-center justify-center gap-1 text-xs text-slate-500 mb-2">
                      <Lock size={12} />
                      <span>{language === 'en' ? 'Unlock at level' : 'Mở khóa ở cấp'} {pet.unlockLevel}</span>
                    </div>
                  )}

                  {unlocked && pet.abilities && (
                    <div className="text-xs text-slate-600 mb-3">
                      {pet.abilities.map((ability, i) => (
                        <div key={i}>✨ {ability}</div>
                      ))}
                    </div>
                  )}

                  {unlocked && !isActive && (
                    <Button variant="secondary" size="sm">
                      {language === 'en' ? 'Select' : 'Chọn'}
                    </Button>
                  )}

                  {isActive && (
                    <div className="text-green-600 flex items-center justify-center gap-1">
                      <Check size={16} />
                      <span className="text-xs font-bold">
                        {language === 'en' ? 'Active' : 'Đang dùng'}
                      </span>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AvatarCustomization;
