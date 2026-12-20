import { supabase } from '../lib/supabaseClient';

const TABLE = 'beats';
const BUCKET = 'beats-audio';

export async function fetchBeats() {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Erro ao carregar beats.');
  }

  return data || [];
}

export async function uploadBeatAudio(file, userId) {
  if (!file) {
    throw new Error('Nenhum arquivo selecionado.');
  }

  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}.${fileExt}`;
  const filePath = `${userId || 'admin'}/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message || 'Erro ao fazer upload do áudio.');
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(filePath);

  return {
    filePath,
    publicUrl,
  };
}

export async function createBeat(payload) {
  // payload esperado: { nome, bpm, chave, categoria, preco, audio_url }
  const { data, error } = await supabase
    .from(TABLE)
    .insert(payload)
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message || 'Erro ao criar beat.');
  }

  return data;
}

export async function deleteBeat(id) {
  const { error } = await supabase.from(TABLE).delete().eq('id', id);

  if (error) {
    throw new Error(error.message || 'Erro ao excluir beat.');
  }
}

