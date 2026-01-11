import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, throwError } from 'rxjs';
import { DocumentItem } from '../models/document-item';

export interface DocumentChangeRequest {
  id: string;
  nombre: string;
  descripcion: string;
  activo: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  constructor() {}

  // Simular API call para actualizar documentos
  updateDocuments(documents: DocumentChangeRequest[]): Observable<any> {
    console.log('📤 Enviando documentos a la API:', documents);
    
    // Simular latencia de red
    return of({
      success: true,
      message: `${documents.length} documentos actualizados correctamente`,
      timestamp: new Date(),
      updatedIds: documents.map(d => d.id)
    }).pipe(
      delay(1500)
      // Descomenta la siguiente línea para simular una falla
      // throwError(() => new Error('❌ Error al conectar con la API'))
    );
  }

  // Método para simular falla (útil para testing)
  updateDocumentsWithFail(documents: DocumentChangeRequest[]): Observable<any> {
    return throwError(() => new Error('❌ Error al conectar con la API: Servidor no disponible'));
  }

  // Método para simular fallo aleatorio (útil para testing)
  updateDocumentsRandom(documents: DocumentChangeRequest[]): Observable<any> {
    const shouldFail = Math.random() > 0.7; // 30% de probabilidad de fallar
    
    if (shouldFail) {
      return throwError(() => new Error('❌ Error aleatorio en la API'));
    }

    return this.updateDocuments(documents);
  }
}
