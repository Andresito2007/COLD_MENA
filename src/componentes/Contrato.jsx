import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, FileSignature, ArrowLeft } from 'lucide-react'
import misProformas from './MisProformas/datos'
import Estilo from '../estilos/MisProformas.module.css'

function Contrato() {
  const { id } = useParams()
  const proforma = misProformas.find((p) => String(p.id) === String(id))

  if (!proforma) {
    return (
      <div className="text-center">
        <h2 className={`fw-bold ${Estilo.titulo}`}>CONTRATO</h2>
        <p className="text-muted">No se encontró la proforma seleccionada.</p>
        <Link to="/mis_proformas" className={`btn ${Estilo.botonEditar}`}>
          <ArrowLeft size={16} className="me-1" /> VOLVER A MIS PROFORMAS
        </Link>
      </div>
    )
  }

  return (
    <>
      <div className="text-center mb-4">
        <h2 className={`fw-bold ${Estilo.titulo}`}>CONTRATO DE SERVICIO</h2>
        <p className="text-muted">Confirma la proforma aprobada para generar el contrato.</p>
      </div>

      <div className="d-flex justify-content-center">
        <div className={`card ${Estilo.tarjeta}`} style={{ maxWidth: '650px', width: '100%' }}>
          <div className="card-body p-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <FileSignature size={28} color="#A44949" />
              <h5 className="fw-bold m-0">Datos del contrato</h5>
            </div>

            <div className="table-responsive">
              <table className="table table-bordered align-middle mb-4">
                <tbody>
                  <tr>
                    <th>Tipo de evento</th>
                    <td>{proforma.tipo}</td>
                  </tr>
                  <tr>
                    <th>Fecha</th>
                    <td>{proforma.fecha}</td>
                  </tr>
                  <tr>
                    <th>Lugar</th>
                    <td>{proforma.lugar}</td>
                  </tr>
                  <tr>
                    <th>Invitados</th>
                    <td>{proforma.invitados}</td>
                  </tr>
                  <tr>
                    <th>Paquete</th>
                    <td>{proforma.paquete}</td>
                  </tr>
                  <tr>
                    <th>Estado</th>
                    <td><span className={`${Estilo.estado} ${Estilo.aprobada}`}>APROBADA</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="alert alert-success d-flex align-items-center gap-2" role="alert">
              <CheckCircle2 size={20} />
              La proforma fue aprobada. Ahora puedes confirmar el contrato del evento.
            </div>

            <div className="d-flex flex-column flex-md-row gap-2 justify-content-between mt-4">
              <Link to="/mis_proformas" className={`btn ${Estilo.botonEliminar}`}>
                <ArrowLeft size={16} className="me-1" /> VOLVER
              </Link>
              <button
                type="button"
                className={`btn ${Estilo.botonEditar}`}
                onClick={() => alert('Contrato confirmado correctamente')}
              >
                <CheckCircle2 size={16} className="me-1" /> CONFIRMAR CONTRATO
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contrato
