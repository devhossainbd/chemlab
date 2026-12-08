import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, Text, View } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { EmptyState } from '../../src/components/EmptyState';
import { Screen } from '../../src/components/Screen';
import { isFirebaseConfigured } from '../../src/services/firebase';
import { subscribeToDocuments, uploadDocument, type SavedDocument } from '../../src/services/documents';
import { useTheme } from '../../src/theme/ThemeProvider';
import { space } from '../../src/theme/tokens';

const MAX_FILE_SIZE = 20 * 1024 * 1024;

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(date: Date | null) {
  return date ? date.toLocaleString() : 'Just uploaded';
}

export default function DocumentsScreen() {
  const { colors } = useTheme();
  const firebaseConfigured = isFirebaseConfigured();
  const [documents, setDocuments] = useState<SavedDocument[]>([]);
  const [loading, setLoading] = useState(firebaseConfigured);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(
    firebaseConfigured ? '' : 'Firebase is not configured. Add your Firebase web app values to the project .env file.'
  );

  useEffect(() => {
    if (!firebaseConfigured) return;

    let active = true;
    let unsubscribe: (() => void) | undefined;

    subscribeToDocuments(
      (savedDocuments) => {
        if (active) {
          setDocuments(savedDocuments);
          setLoading(false);
        }
      },
      (loadError) => {
        if (active) {
          setError(loadError.message);
          setLoading(false);
        }
      }
    ).then((stopListening) => {
      if (active) unsubscribe = stopListening;
      else stopListening();
    }).catch((loadError: unknown) => {
      if (active) {
        setError(loadError instanceof Error ? loadError.message : String(loadError));
        setLoading(false);
      }
    });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [firebaseConfigured]);

  async function pickAndUpload() {
    setError('');
    setMessage('');
    setUploading(true);

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        multiple: false,
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;

      const asset = result.assets[0];
      if (asset.size !== undefined && asset.size > MAX_FILE_SIZE) {
        throw new Error('Files must be 20 MB or smaller.');
      }

      const webFile = Platform.OS === 'web' ? asset.file : undefined;
      await uploadDocument({
        name: asset.name,
        uri: asset.uri,
        mimeType: asset.mimeType,
        size: asset.size,
        webFile,
      });
      setMessage(`${asset.name} uploaded and saved.`);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : String(uploadError));
    } finally {
      setUploading(false);
    }
  }

  return (
    <Screen title="Documents Library" subtitle="Files are stored in Firebase Storage with private metadata in Firestore.">
      <Card>
        <View style={{ gap: space.md }}>
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>Upload a document</Text>
          <Text style={{ color: colors.muted, fontSize: 14 }}>
            Choose a file to upload it to your private library. Maximum file size: 20 MB.
          </Text>
          <Button
            label={uploading ? 'Uploading…' : 'Choose file'}
            icon="cloud-upload-outline"
            onPress={pickAndUpload}
            disabled={uploading}
          />
          {uploading ? <ActivityIndicator color={colors.primary} /> : null}
          {message ? <Text accessibilityRole="alert" style={{ color: colors.ok }}>{message}</Text> : null}
          {error ? <Text accessibilityRole="alert" style={{ color: colors.danger }}>{error}</Text> : null}
        </View>
      </Card>

      <View style={{ gap: space.md }}>
        <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>
          Saved documents
        </Text>
        {loading ? (
          <ActivityIndicator color={colors.primary} />
        ) : documents.length === 0 ? (
          <Card><EmptyState icon="documents-outline" title="No documents yet" body="Uploaded files will appear here after Firebase saves them." /></Card>
        ) : documents.map((document) => (
          <Card key={document.id}>
            <View style={{ gap: space.xs }}>
              <Text style={{ color: colors.text, fontSize: 15, fontWeight: '600' }}>{document.name}</Text>
              <Text style={{ color: colors.muted, fontSize: 13 }}>
                {formatSize(document.size)} · {document.mimeType}
              </Text>
              <Text style={{ color: colors.muted, fontSize: 12 }}>{formatDate(document.createdAt)}</Text>
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
