import { useState, useEffect, useCallback } from 'react';
import { getGalleryPhotos, uploadGalleryPhoto, deleteGalleryPhoto, updateGalleryPhoto } from '../services/galleryService';

export function useGallery(visibleOnly = true) {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);
  const [error, setError] = useState(null);

  const fetchPhotos = useCallback(async () => {
    setLoading(true);
    const result = await getGalleryPhotos(visibleOnly);
    setPhotos(result.data || []);
    setIsDemo(result.isDemo);
    setError(result.error);
    setLoading(false);
  }, [visibleOnly]);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  const addPhoto = async (file, metadata) => {
    const result = await uploadGalleryPhoto(file, metadata);
    if (result.data) await fetchPhotos();
    return result;
  };

  const removePhoto = async (id, storagePath) => {
    const result = await deleteGalleryPhoto(id, storagePath);
    if (result.success) await fetchPhotos();
    return result;
  };

  const editPhoto = async (id, fields) => {
    const result = await updateGalleryPhoto(id, fields);
    if (result.data) await fetchPhotos();
    return result;
  };

  return { photos, loading, isDemo, error, reload: fetchPhotos, addPhoto, removePhoto, editPhoto };
}
