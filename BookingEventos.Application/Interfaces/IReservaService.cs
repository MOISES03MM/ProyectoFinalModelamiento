using BookingEventos.Application.DTOs;
using BookingEventos.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace BookingEventos.Application.Interfaces
{
    public interface IReservaService
    {
        Task<string> CrearReserva(ReservaCreacionDto datos);

        Task<IEnumerable<Reserva>> ObtenerReservas();
    }
}
