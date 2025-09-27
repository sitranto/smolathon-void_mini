using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrafficProcessingApi.ContentManager.Context.Migrations
{
    /// <inheritdoc />
    public partial class RemoveMaterialTag : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "MaterialTag");

            migrationBuilder.AddColumn<Guid>(
                name: "TagId",
                table: "Material",
                type: "uuid",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.CreateIndex(
                name: "IX_Material_TagId",
                table: "Material",
                column: "TagId");

            migrationBuilder.AddForeignKey(
                name: "FK_Material_Tag_TagId",
                table: "Material",
                column: "TagId",
                principalTable: "Tag",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Material_Tag_TagId",
                table: "Material");

            migrationBuilder.DropIndex(
                name: "IX_Material_TagId",
                table: "Material");

            migrationBuilder.DropColumn(
                name: "TagId",
                table: "Material");

            migrationBuilder.CreateTable(
                name: "MaterialTag",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    MaterialId = table.Column<Guid>(type: "uuid", nullable: false),
                    TagId = table.Column<Guid>(type: "uuid", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MaterialTag", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MaterialTag_Material_MaterialId",
                        column: x => x.MaterialId,
                        principalTable: "Material",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_MaterialTag_Tag_TagId",
                        column: x => x.TagId,
                        principalTable: "Tag",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_MaterialTag_MaterialId",
                table: "MaterialTag",
                column: "MaterialId");

            migrationBuilder.CreateIndex(
                name: "IX_MaterialTag_TagId",
                table: "MaterialTag",
                column: "TagId");
        }
    }
}
