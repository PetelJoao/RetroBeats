import { useCallback, useEffect, useState } from 'react';
import { fetchBeats, createBeat, deleteBeat, uploadBeatAudio } from '../services/beatsService';
import { getCurrentUser } from '../services/authService';

export function useBeats() {
  const [beats, setBeats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadBeats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchBeats();
      setBeats(data);
    } catch (err) {
      setError(err.message || 'Erro ao carregar beats.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBeats();
  }, [loadBeats]);

  const createBeatWithUpload = useCallback(
    async ({ nome, bpm, chave, categoria, preco, file }) => {
      setError('');
      setLoading(true);
      try {
        const user = await getCurrentUser();
        const userId = user?.id;

        const { publicUrl } = await uploadBeatAudio(file, userId);

        const beat = await createBeat({
          nome,
          bpm,
          chave,
          categoria,
          preco,
          audio_url: publicUrl,
        });

        setBeats((prev) => [beat, ...prev]);
        return beat;
      } catch (err) {
        setError(err.message || 'Erro ao criar beat.');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteBeatById = useCallback(async (id) => {
    setError('');
    try {
      await deleteBeat(id);
      setBeats((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      setError(err.message || 'Erro ao excluir beat.');
      throw err;
    }
  }, []);

  return {
    beats,
    loading,
    error,
    reload: loadBeats,
    createBeatWithUpload,
    deleteBeat: deleteBeatById,
  };
}

