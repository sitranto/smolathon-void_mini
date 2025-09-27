using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrafficProcessingApi.Analytics.Context.Migrations
{
    /// <inheritdoc />
    public partial class UpdateTrafficLights : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "District",
                table: "TrafficLight");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "District",
                table: "TrafficLight",
                type: "text",
                nullable: false,
                defaultValue: "");
        }
    }
}
