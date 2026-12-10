import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MealPhoto } from '@/types/meal';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, X, Image, Calendar, Clock, Plus, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface MealHistoryProps {
  photos: MealPhoto[];
  onAddPhoto: (photo: MealPhoto) => void;
  onDeletePhoto: (id: string) => void;
}

export const MealHistory = ({ photos, onAddPhoto, onDeletePhoto }: MealHistoryProps) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [mealName, setMealName] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<MealPhoto | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCapturing(true);
    } catch (error) {
      toast.error('Could not access camera. Please use file upload instead.');
      console.error('Camera access error:', error);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCapturing(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        setCapturedImage(imageData);
        stopCamera();
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const savePhoto = () => {
    if (!capturedImage) return;
    
    const now = new Date();
    const newPhoto: MealPhoto = {
      id: crypto.randomUUID(),
      imageData: capturedImage,
      mealName: mealName || 'My Meal',
      date: now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      timestamp: now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      notes: notes || undefined,
    };
    
    onAddPhoto(newPhoto);
    setCapturedImage(null);
    setMealName('');
    setNotes('');
    toast.success('Meal photo saved to history!');
  };

  const cancelCapture = () => {
    stopCamera();
    setCapturedImage(null);
    setMealName('');
    setNotes('');
  };

  const groupedPhotos = photos.reduce((acc, photo) => {
    if (!acc[photo.date]) {
      acc[photo.date] = [];
    }
    acc[photo.date].push(photo);
    return acc;
  }, {} as Record<string, MealPhoto[]>);

  return (
    <div className="space-y-6">
      {/* Capture Section */}
      <Card className="surface-card border-dashed border-2 border-primary/30">
        <CardContent className="p-6">
          <AnimatePresence mode="wait">
            {isCapturing ? (
              <motion.div
                key="camera"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-4"
              >
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full rounded-xl aspect-[4/3] object-cover bg-muted"
                />
                <div className="flex gap-3 justify-center">
                  <Button onClick={capturePhoto} className="gap-2">
                    <Camera className="w-4 h-4" />
                    Snap Photo
                  </Button>
                  <Button variant="outline" onClick={stopCamera}>
                    Cancel
                  </Button>
                </div>
              </motion.div>
            ) : capturedImage ? (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-4"
              >
                <div className="relative">
                  <img 
                    src={capturedImage} 
                    alt="Captured meal" 
                    className="w-full rounded-xl aspect-[4/3] object-cover"
                  />
                  <button
                    onClick={cancelCapture}
                    className="absolute top-2 right-2 p-2 bg-background/80 rounded-full hover:bg-background transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <Input
                  placeholder="What did you cook? (e.g., Jollof Rice)"
                  value={mealName}
                  onChange={(e) => setMealName(e.target.value)}
                  className="rounded-xl"
                />
                <Input
                  placeholder="Add notes (optional)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="rounded-xl"
                />
                <div className="flex gap-3">
                  <Button onClick={savePhoto} className="flex-1 gap-2">
                    <Plus className="w-4 h-4" />
                    Save to History
                  </Button>
                  <Button variant="outline" onClick={cancelCapture}>
                    Cancel
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="actions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-4"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Camera className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Snap Your Meal</h3>
                  <p className="text-sm text-muted-foreground">
                    Take a photo of what you cooked today!
                  </p>
                </div>
                <div className="flex gap-3 justify-center">
                  <Button onClick={startCamera} className="gap-2">
                    <Camera className="w-4 h-4" />
                    Open Camera
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => fileInputRef.current?.click()}
                    className="gap-2"
                  >
                    <Image className="w-4 h-4" />
                    Upload Photo
                  </Button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* History Section */}
      <div className="space-y-4">
        <h3 className="font-heading text-xl font-semibold text-foreground">
          Your Cooking History
        </h3>
        
        {Object.keys(groupedPhotos).length === 0 ? (
          <Card className="surface-card">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
                <Image className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                No meal photos yet. Start snapping your delicious Nigerian dishes!
              </p>
            </CardContent>
          </Card>
        ) : (
          Object.entries(groupedPhotos)
            .sort((a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime())
            .map(([date, dayPhotos]) => (
              <div key={date} className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{date}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {dayPhotos.map((photo, index) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Dialog>
                        <DialogTrigger asChild>
                          <div
                            className="relative group cursor-pointer rounded-xl overflow-hidden aspect-square"
                            onClick={() => setSelectedPhoto(photo)}
                          >
                            <img
                              src={photo.imageData}
                              alt={photo.mealName}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="absolute bottom-2 left-2 right-2 text-white">
                                <p className="font-medium text-sm truncate">{photo.mealName}</p>
                                <p className="text-xs opacity-80">{photo.timestamp}</p>
                              </div>
                            </div>
                          </div>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg">
                          <DialogHeader>
                            <DialogTitle className="flex items-center justify-between">
                              <span>{photo.mealName}</span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive hover:text-destructive"
                                onClick={() => {
                                  onDeletePhoto(photo.id);
                                  toast.success('Photo deleted');
                                }}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <img
                              src={photo.imageData}
                              alt={photo.mealName}
                              className="w-full rounded-xl aspect-[4/3] object-cover"
                            />
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {photo.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {photo.timestamp}
                              </span>
                            </div>
                            {photo.notes && (
                              <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                {photo.notes}
                              </p>
                            )}
                          </div>
                        </DialogContent>
                      </Dialog>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
};
