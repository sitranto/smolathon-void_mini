using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrafficProcessingApi.Analytics.Context.Migrations
{
    /// <inheritdoc />
    public partial class AddEvacuationStatistic : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "EvacuationStatistic",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Date = table.Column<DateOnly>(type: "date", nullable: false),
                    TowTruckCount = table.Column<int>(type: "integer", nullable: false),
                    TripsCount = table.Column<int>(type: "integer", nullable: false),
                    EvacuationsCount = table.Column<int>(type: "integer", nullable: false),
                    Income = table.Column<decimal>(type: "numeric", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EvacuationStatistic", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "EvacuationStatistic");
        }
    }
}
