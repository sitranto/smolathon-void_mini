using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrafficProcessingApi.Analytics.Context.Migrations
{
    /// <inheritdoc />
    public partial class AddTrafficLight : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "TrafficLightStatus",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Name = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TrafficLightStatus", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "TrafficLightType",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TrafficLightType", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "TrafficLight",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Adress = table.Column<string>(type: "text", nullable: false),
                    TrafficLightTypeId = table.Column<Guid>(type: "uuid", nullable: false),
                    Year = table.Column<int>(type: "integer", nullable: false),
                    District = table.Column<string>(type: "text", nullable: false),
                    TrafficLightStatusId = table.Column<Guid>(type: "uuid", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TrafficLight", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TrafficLight_TrafficLightStatus_TrafficLightStatusId",
                        column: x => x.TrafficLightStatusId,
                        principalTable: "TrafficLightStatus",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TrafficLight_TrafficLightType_TrafficLightTypeId",
                        column: x => x.TrafficLightTypeId,
                        principalTable: "TrafficLightType",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_TrafficLight_TrafficLightStatusId",
                table: "TrafficLight",
                column: "TrafficLightStatusId");

            migrationBuilder.CreateIndex(
                name: "IX_TrafficLight_TrafficLightTypeId",
                table: "TrafficLight",
                column: "TrafficLightTypeId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "TrafficLight");

            migrationBuilder.DropTable(
                name: "TrafficLightStatus");

            migrationBuilder.DropTable(
                name: "TrafficLightType");
        }
    }
}
