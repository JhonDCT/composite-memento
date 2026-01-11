import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../models/usuario';
import { DocumentTable } from '../../models/document-table';
import { DocumentItem } from '../../models/document-item';
import { DocumentService, DocumentChangeRequest } from '../../services/document.service';
import { MementoCaretaker } from '../../models/memento/memento-caretaker';

@Component({
  selector: 'app-composite',
  imports: [CommonModule, FormsModule],
  templateUrl: './composite.component.html',
  styleUrl: './composite.component.scss'
})
export class CompositeComponent implements OnInit {
  usuarios: Usuario[] = [];
  selectedModo: 'lectura' | 'edicion' = 'lectura';
  
  // Patrón Memento
  mementoCaretaker = new MementoCaretaker();
  
  // Estados de sincronización
  sinchronizando: { [usuarioId: string]: boolean } = {};
  mensajeSincronizacion: { [usuarioId: string]: string } = {};
  
  constructor(private documentService: DocumentService) {}

  ngOnInit(): void {
    this.crearDatos();
  }

  crearDatos(): void {
    // Crear tabla de documentos 1
    const tabla1 = new DocumentTable('tabla-1', 'Documentos Generales');
    tabla1.agregarDocumento(new DocumentItem('doc-1', 'Contrato Laboral', 'Contrato principal'));
    tabla1.agregarDocumento(new DocumentItem('doc-2', 'Nómina', 'Documento de pago'));
    tabla1.agregarDocumento(new DocumentItem('doc-3', 'Beneficios', 'Plan de beneficios'));
    tabla1.agregarDocumento(new DocumentItem('doc-6', 'Reglamento', 'Normas empresa'));
    tabla1.agregarDocumento(new DocumentItem('doc-7', 'Evaluación', 'Desempeño anual'));
    tabla1.agregarDocumento(new DocumentItem('doc-8', 'Capacitación', 'Cursos obligatorios'));
    tabla1.agregarDocumento(new DocumentItem('doc-9', 'Seguros', 'Cobertura de salud'));
    tabla1.agregarDocumento(new DocumentItem('doc-10', 'Vacaciones', 'Política de descanso'));

    // Crear tabla de documentos 2
    const tabla2 = new DocumentTable('tabla-2', 'Documentos Especiales');
    tabla2.agregarDocumento(new DocumentItem('doc-4', 'Certificado Médico', 'Reporte de salud'));
    tabla2.agregarDocumento(new DocumentItem('doc-5', 'Permisos', 'Licencia especial', false));

    // Crear usuarios
    this.usuarios = [
      new Usuario('user-1', 'Juan Pérez', 'juan@example.com', tabla1),
      new Usuario('user-2', 'María García', 'maria@example.com', tabla2)
    ];
  }

  cambiarModo(usuario: Usuario, modo: 'lectura' | 'edicion'): void {
    usuario.documentoTable.cambiarModo(modo);
    this.selectedModo = modo;
    
    // Cuando entras en edición, guarda el estado actual (memento)
    if (modo === 'edicion') {
      this.guardarEstadoAnterior(usuario);
      console.log('📸 Estado guardado con patrón Memento');
    }
  }

  // Patrón Memento: Guardar estado actual antes de cambios
  guardarEstadoAnterior(usuario: Usuario): void {
    const documentos = usuario.documentoTable.obtenerTodos() as DocumentItem[];
    documentos.forEach(doc => {
      const memento = doc.createMemento();
      this.mementoCaretaker.saveMemento(doc.id, memento);
    });
  }

  toggleDocumento(documento: DocumentItem): void {
    documento.toggleActivo();
  }

  eliminarDocumento(usuario: Usuario, docId: string): void {
    usuario.documentoTable.eliminar(docId);
  }

  toggleTodos(usuario: Usuario): void {
    usuario.documentoTable.toggleActivo();
  }

  obtenerDocumentos(usuario: Usuario): DocumentItem[] {
    return usuario.documentoTable.obtenerDocumentosPaginados();
  }

  obtenerTodosDocumentos(usuario: Usuario): DocumentItem[] {
    return usuario.documentoTable.obtenerTodos() as DocumentItem[];
  }

  estaEnEdicion(usuario: Usuario): boolean {
    return usuario.documentoTable.modo === 'edicion';
  }

  // Métodos de paginación
  irAPagina(usuario: Usuario, pagina: number): void {
    usuario.documentoTable.irAPagina(pagina);
  }

  paginaAnterior(usuario: Usuario): void {
    usuario.documentoTable.paginaAnterior();
  }

  paginaSiguiente(usuario: Usuario): void {
    usuario.documentoTable.paginaSiguiente();
  }

  cambiarItemsPorPagina(usuario: Usuario, cantidad: number): void {
    usuario.documentoTable.cambiarItemsPorPagina(cantidad);
  }

  obtenerPaginasArray(usuario: Usuario): number[] {
    const totalPaginas = usuario.documentoTable.obtenerTotalPaginas();
    return Array.from({ length: totalPaginas }, (_, i) => i + 1);
  }

  // Patrón Memento + API: Detectar cambios y sincronizar
  sincronizarDocumentos(usuario: Usuario): void {
    const documentos = usuario.documentoTable.obtenerTodos() as DocumentItem[];
    const cambios: DocumentChangeRequest[] = [];

    // Detectar solo los documentos que cambiaron
    documentos.forEach(doc => {
      const memento = this.mementoCaretaker.getMemento(doc.id);
      if (memento) {
        // Comparar estado actual con estado guardado
        const cambio = {
          id: doc.id,
          nombre: doc.nombre,
          descripcion: doc.descripcion,
          activo: doc.activo
        };

        // Si el estado es diferente, incluirlo en los cambios
        if (
          memento.getNombre() !== doc.nombre ||
          memento.getDescripcion() !== doc.descripcion ||
          memento.getActivo() !== doc.activo
        ) {
          cambios.push(cambio);
          console.log(`📝 Cambio detectado en: ${doc.nombre}`);
        }
      }
    });

    if (cambios.length === 0) {
      this.mensajeSincronizacion[usuario.id] = '✅ No hay cambios por sincronizar';
      setTimeout(() => {
        this.mensajeSincronizacion[usuario.id] = '';
      }, 3000);
      return;
    }

    // Enviar cambios a la API
    this.sinchronizando[usuario.id] = true;
    this.mensajeSincronizacion[usuario.id] = `⏳ Sincronizando ${cambios.length} documento(s)...`;

    this.documentService.updateDocuments(cambios).subscribe({
      next: (response) => {
        // Éxito: Actualizar mementos con nuevo estado
        console.log('✅ API Response:', response);
        documentos.forEach(doc => {
          const memento = doc.createMemento();
          this.mementoCaretaker.saveMemento(doc.id, memento);
        });

        this.mensajeSincronizacion[usuario.id] = `✅ ${response.message}`;
        this.sinchronizando[usuario.id] = false;

        setTimeout(() => {
          this.mensajeSincronizacion[usuario.id] = '';
        }, 3000);
      },
      error: (error) => {
        // Error: Restaurar estado anterior usando Memento
        console.error('❌ Error:', error.message);
        
        documentos.forEach(doc => {
          const memento = this.mementoCaretaker.getMemento(doc.id);
          if (memento) {
            doc.restoreFromMemento(memento);
            console.log(`🔄 Restaurado: ${doc.nombre}`);
          }
        });

        this.mensajeSincronizacion[usuario.id] = `❌ ${error.message} - Cambios revertidos`;
        this.sinchronizando[usuario.id] = false;

        setTimeout(() => {
          this.mensajeSincronizacion[usuario.id] = '';
        }, 5000);
      }
    });
  }
}
